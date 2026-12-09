export const employees = [
  {
    id: 1,
    firstName: 'Ada',
    lastName: 'Lovelace',
    email: 'ada@hrms.dev',
    position: 'Manager',
    level: 'Lead',
    department: { name: 'Management', description: 'Leads the company' },
    isAvailable: true,
    profilePicture: '',
  },
  {
    id: 2,
    firstName: 'Grace',
    lastName: 'Hopper',
    email: 'grace@hrms.dev',
    position: 'Developer',
    level: 'Senior',
    department: { name: 'Engineering', description: 'Builds the products' },
    isAvailable: true,
    profilePicture: '',
  },
  {
    id: 3,
    firstName: 'Alan',
    lastName: 'Turing',
    email: 'alan@hrms.dev',
    position: 'QA',
    level: 'Mid',
    department: { name: 'Engineering', description: 'Builds the products' },
    isAvailable: false,
    profilePicture: '',
  },
];

export const projects = [
  { id: 1, name: 'Apollo', description: 'The new HR portal', image: '/favicon.ico', subProjectIds: [2, 3] },
  { id: 2, name: 'Apollo Mobile', description: 'Mobile app for the portal', image: '/favicon.ico', subProjectIds: [4] },
  { id: 3, name: 'Apollo Reports', description: 'Reporting module', image: '/favicon.ico', subProjectIds: [] },
  { id: 4, name: 'Apollo Push', description: 'Push notifications for the app', image: '/favicon.ico', subProjectIds: [] },
];

export const candidates = [
  { id: 1, firstName: 'Linus', lastName: 'Pauling', email: 'linus@mail.dev', position: 'Developer', status: 'CV evaluation', offerAccepted: false },
  { id: 2, firstName: 'Marie', lastName: 'Curie', email: 'marie@mail.dev', position: 'QA', status: 'Interview preparation', offerAccepted: false },
  { id: 3, firstName: 'Niels', lastName: 'Bohr', email: 'niels@mail.dev', position: 'Designer', status: 'Interview Feedback', offerAccepted: false },
  { id: 4, firstName: 'Max', lastName: 'Planck', email: 'max@mail.dev', position: 'Manager', status: 'Rejected', offerAccepted: false },
  { id: 5, firstName: 'Lise', lastName: 'Meitner', email: 'lise@mail.dev', position: 'Developer', status: 'Approved', offerAccepted: true },
  { id: 6, firstName: 'Emmy', lastName: 'Noether', email: 'emmy@mail.dev', position: 'Developer', status: 'Approved', offerAccepted: false },
];

export const timeOffRequests = [
  { id: 1, employeeId: 1, startDate: '2026-12-14', endDate: '2026-12-21', type: 'Vacation', status: 'Pending', comment: 'Need to take a break' },
  { id: 2, employeeId: 2, startDate: '2026-12-10', endDate: '2026-12-12', type: 'Sick Leave', status: 'Approved' },
  { id: 3, employeeId: 3, startDate: '2027-01-05', endDate: '2027-01-09', type: 'Unpaid Leave', status: 'Rejected', comment: 'Moving apartments' },
  { id: 4, employeeId: 1, startDate: '2027-02-01', endDate: '2027-02-03', type: 'Vacation', status: 'Rejected' },
];
