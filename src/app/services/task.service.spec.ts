import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  it('deve adicionar uma tarefa', () => {
    const initial = service.tasks().length;

    service.add({
      id: '123',
      title: 'Teste',
      due: '2026-04-30',
      level: 'low',
      desc: '',
      status: 'todo'
    });

    expect(service.tasks().length).toBe(initial + 1);
  });

  it('deve remover uma tarefa', () => {
    const task = service.tasks()[0];

    service.delete(task.id);

    expect(service.tasks().find(t => t.id === task.id)).toBeUndefined();
  });
});