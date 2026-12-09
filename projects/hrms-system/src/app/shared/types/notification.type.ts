export type Notification = {
  id: number;
  assigneeId: number;
  title: string;
  message: string;
  type: 'timeoff' | 'success' | 'warning' | 'error';
  approved: boolean;
  date: string;
}
