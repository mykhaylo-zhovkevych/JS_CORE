export type TimeOffRequest = {
  id: number;
  employeeId: number;
  startDate: string;
  endDate: string;
  type: 'Vacation' | 'Sick Leave' | 'Maternity Leave' | 'Paternity Leave' | 'Unpaid Leave';
  status: 'Pending' | 'Approved' | 'Rejected';
  comment?: string;
}

export type NewTimeOffRequest = Pick<TimeOffRequest, 'startDate' | 'endDate' | 'type' | 'comment'>;
