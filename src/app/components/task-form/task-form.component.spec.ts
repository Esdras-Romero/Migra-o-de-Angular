import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskFormComponent } from './task-form.component';

describe('TaskFormComponent', () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('não deve salvar sem título', () => {
  component.title = '';
  component.due = '2026-04-30';

  let emitindo = false;
  // Subscreve ao evento para ver se ele dispara
  component.close.subscribe(() => emitindo = true);

  component.save();

  expect(emitindo).toBe(false);
});
});