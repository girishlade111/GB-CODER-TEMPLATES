import { MemoryService } from '@feathersjs/memory';

export interface TaskRecord {
  id: number;
  title: string;
  completed: boolean;
}

export function createTasksService() {
  return new MemoryService<TaskRecord>({
    startId: 1,
    store: {
      1: { id: 1, title: 'Register Feathers MemoryService', completed: true },
      2: { id: 2, title: 'Enable Koa REST Transport', completed: true },
      3: { id: 3, title: 'Attach Service Hooks', completed: false },
    },
    paginate: {
      default: 10,
      max: 50,
    },
  });
}
