import { Injectable, NotFoundException } from '@nestjs/common';

export interface ProjectTask {
  id: number;
  title: string;
  module: string;
  done: boolean;
}

@Injectable()
export class AppService {
  private readonly items: ProjectTask[] = [
    { id: 1, title: 'Bootstrap NestFactory Application', module: 'core', done: true },
    { id: 2, title: 'Inject AppService via Constructor', module: 'di', done: true },
    { id: 3, title: 'Add Custom Feature Module', module: 'api', done: false },
  ];
  private nextId = 4;

  getHealth() {
    return {
      status: 'ok',
      framework: 'nestjs',
      language: 'typescript',
      runtime: process.version,
      uptimeSeconds: Math.round(process.uptime()),
    };
  }

  findAll(): { count: number; items: ProjectTask[] } {
    return { count: this.items.length, items: this.items };
  }

  findOne(id: number): ProjectTask {
    const found = this.items.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Item ${id} not found`);
    }
    return found;
  }

  create(title: string, moduleName = 'general'): ProjectTask {
    const item: ProjectTask = {
      id: this.nextId++,
      title: title.trim(),
      module: moduleName.trim() || 'general',
      done: false,
    };
    this.items.push(item);
    return item;
  }
}
