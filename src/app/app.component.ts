import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardComponent } from './components/board/board.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { Task } from './models/task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, BoardComponent, TaskFormComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  // controla modal
  showForm = signal(false);

  // tarefa sendo editada
  editingTask = signal<Task | null>(null);

  openNewTask() {
    this.editingTask.set(null);
    this.showForm.set(true);
  }

  openEditTask(task: Task) {
    this.editingTask.set(task);
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
    this.editingTask.set(null);
  }
}
