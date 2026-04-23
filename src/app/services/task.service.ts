import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasksSignal = signal<Task[]>(this.seed());

  tasks = this.tasksSignal.asReadonly();

  // CRUD

  add(task: Task) {
    this.tasksSignal.update(tasks => [...tasks, task]);
  }

  update(updated: Task) {
    this.tasksSignal.update(tasks =>
      tasks.map(t => t.id === updated.id ? updated : t)
    );
  }

  delete(id: string) {
    this.tasksSignal.update(tasks =>
      tasks.filter(t => t.id !== id)
    );
  }

  move(id: string, status: Task['status']) {
    this.tasksSignal.update(tasks =>
      tasks.map(t =>
        t.id === id ? { ...t, status } : t
      )
    );
  }

  // dados iniciais
  private seed(): Task[] {
    return [
      {
        id: this.uid(),
        title: 'Ler capítulo de Angular',
        due: this.addDays(2),
        level: 'high',
        desc: 'Focar em signals',
        status: 'todo'
      },
      {
        id: this.uid(),
        title: 'Resolver exercícios',
        due: this.addDays(5),
        level: 'medium',
        desc: 'Lista prática',
        status: 'doing'
      }
    ];
  }

  // helpers

  private uid(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  }

  private addDays(n: number): string {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  }
}