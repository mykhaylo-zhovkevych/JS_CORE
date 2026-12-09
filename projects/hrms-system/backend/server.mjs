import express from 'express';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { candidates, employees, projects, timeOffRequests } from './data.mjs';

const PORT = process.env.PORT ?? 3100;
const SECRET = process.env.TOKEN_SECRET ?? 'hrms-dev-secret';

const ALL_PERMISSIONS = [
  'ViewEmployees',
  'CreateEmployee',
  'EditEmployeeGeneralDetails',
  'EditEmployeePrivateDetails',
  'DeleteEmployee',
  'ApproveTimeOff',
  'RequestTimeOff',
];

const ROLE_PERMISSIONS = {
  Viewer: ['ViewEmployees', 'RequestTimeOff'],
  HR: ['ViewEmployees', 'EditEmployeeGeneralDetails', 'EditEmployeePrivateDetails', 'ApproveTimeOff'],
  Admin: ALL_PERMISSIONS,
};

const permissionsFor = (email) => ROLE_PERMISSIONS[email.includes('admin') ? 'Admin' : 'Viewer'];

const sign = (payload) => createHmac('sha256', SECRET).update(payload).digest('base64url');

const createToken = (email, permissions) => {
  const payload = Buffer.from(JSON.stringify({ email, permissions })).toString('base64url');
  return `${payload}.${sign(payload)}`;
};

const readToken = (token) => {
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString());
  } catch {
    return null;
  }
};

const requireAuth = (req, res, next) => {
  const header = req.get('Authorization') ?? '';
  const user = header.startsWith('Bearer ') ? readToken(header.slice(7)) : null;
  if (!user?.email || !Array.isArray(user.permissions)) return res.status(401).json({ message: 'Not logged in' });
  req.user = user;
  next();
};

const requirePermission = (permission) => (req, res, next) =>
  req.user.permissions.includes(permission)
    ? next()
    : res.status(403).json({ message: `Missing permission ${permission}` });

const findById = (list, name) => (req, res) => {
  const found = list.find((item) => item.id === Number(req.params.id));
  return found
    ? res.json(found)
    : res.status(404).json({ message: `${name} ${req.params.id} not found` });
};

const app = express();
app.use(express.json());

app.post('/api/login', (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(401).json({ message: 'Email and password are required' });
  }
  const permissions = permissionsFor(email);
  res.json({ token: createToken(email, permissions), permissions });
});

app.post('/api/register', (req, res) => {
  const { firstName, lastName, email, password, permissions } = req.body ?? {};
  if (!firstName || !lastName || !email || !password || password.length < 8) {
    return res.status(400).json({ message: 'All fields are required, the password needs at least 8 characters' });
  }
  const granted = Array.isArray(permissions) ? ALL_PERMISSIONS.filter((p) => permissions.includes(p)) : [];
  if (!granted.includes('ViewEmployees')) {
    return res.status(400).json({ message: 'ViewEmployees is required' });
  }
  res.status(201).json({ token: createToken(email, granted), permissions: granted });
});

app.post('/api/logout', (req, res) => res.json({}));

app.get('/api/roles', (req, res) => res.json(ROLE_PERMISSIONS));

app.use('/api', requireAuth);

app.get('/api/employees', (req, res) => res.json(employees));
app.get('/api/employees/:id', findById(employees, 'Employee'));
app.post('/api/employees', requirePermission('CreateEmployee'), (req, res) => {
  const employee = { ...req.body, id: Math.max(0, ...employees.map((e) => e.id)) + 1 };
  employees.push(employee);
  res.status(201).json(employee);
});
app.put('/api/employees/:id', requirePermission('EditEmployeeGeneralDetails'), (req, res) => {
  const index = employees.findIndex((e) => e.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: `Employee ${req.params.id} not found` });
  const { email, profilePicture, ...general } = req.body ?? {};
  const changes = req.user.permissions.includes('EditEmployeePrivateDetails') ? req.body : general;
  employees[index] = { ...employees[index], ...changes, id: employees[index].id };
  res.json(employees[index]);
});
app.delete('/api/employees/:id', requirePermission('DeleteEmployee'), (req, res) => {
  const index = employees.findIndex((e) => e.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: `Employee ${req.params.id} not found` });
  employees.splice(index, 1);
  res.status(204).end();
});

app.get('/api/projects', (req, res) => res.json(projects));
app.get('/api/projects/:id', findById(projects, 'Project'));

app.get('/api/candidates', (req, res) => {
  const search = String(req.query.search ?? '').trim().toLowerCase();
  if (!search) return res.json(candidates);
  res.json(
    candidates.filter((c) =>
      `${c.firstName} ${c.lastName} ${c.position} ${c.status}`.toLowerCase().includes(search),
    ),
  );
});
app.get('/api/candidates/:id', findById(candidates, 'Candidate'));

const TIME_OFF_TYPES = ['Vacation', 'Sick Leave', 'Maternity Leave', 'Paternity Leave', 'Unpaid Leave'];

const employeeOf = (req) => employees.find((e) => e.email === req.user.email);

app.get('/api/time-off', (req, res) => {
  if (req.user.permissions.includes('ApproveTimeOff')) return res.json(timeOffRequests);
  const employee = employeeOf(req);
  res.json(employee ? timeOffRequests.filter((r) => r.employeeId === employee.id) : []);
});
app.post('/api/time-off', requirePermission('RequestTimeOff'), (req, res) => {
  const { startDate, endDate, type, comment } = req.body ?? {};
  const employee = employeeOf(req);
  if (!employee) {
    return res.status(400).json({ message: `No employee has the email ${req.user.email}` });
  }
  if (!startDate || !endDate || endDate < startDate || !TIME_OFF_TYPES.includes(type)) {
    return res.status(400).json({ message: 'A valid type and a start date before the end date are required' });
  }
  const request = {
    id: Math.max(0, ...timeOffRequests.map((r) => r.id)) + 1,
    employeeId: employee.id,
    startDate,
    endDate,
    type,
    status: 'Pending',
    ...(comment ? { comment } : {}),
  };
  timeOffRequests.push(request);
  res.status(201).json(request);
});
app.patch('/api/time-off/:id', requirePermission('ApproveTimeOff'), (req, res) => {
  const request = timeOffRequests.find((r) => r.id === Number(req.params.id));
  if (!request) return res.status(404).json({ message: `Time off request ${req.params.id} not found` });
  const { status } = req.body ?? {};
  if (status !== 'Approved' && status !== 'Rejected') {
    return res.status(400).json({ message: 'Status must be Approved or Rejected' });
  }
  request.status = status;
  res.json(request);
});
app.delete('/api/time-off/:id', requirePermission('ApproveTimeOff'), (req, res) => {
  const index = timeOffRequests.findIndex((r) => r.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: `Time off request ${req.params.id} not found` });
  timeOffRequests.splice(index, 1);
  res.status(204).end();
});

app.use((req, res) => res.status(404).json({ message: `No route for ${req.method} ${req.path}` }));

app.listen(PORT, () => console.log(`HRMS backend listening on http://localhost:${PORT}`));
