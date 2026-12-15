export interface TaskItem {
  id: number;
  title: string;
  category: string;
  done: boolean;
}

export const initialItems: TaskItem[] = [
  { id: 1, title: 'Define Typed Request Contracts', category: 'typescript', done: true },
  { id: 2, title: 'Expose Health Check Endpoint', category: 'monitoring', done: true },
  { id: 3, title: 'Enable Hot Reload with tsx', category: 'dx', done: false }
];
