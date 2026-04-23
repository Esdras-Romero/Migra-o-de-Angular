import { Component, computed, inject } from '@angular/core'; // Adicionado inject
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { TaskCardComponent } from '../task-card/task-card.component';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, TaskCardComponent],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css']
})
export class BoardComponent {
  private taskService = inject(TaskService); // Melhor que usar constructor

  tasks = this.taskService.tasks;

  // Signals computados: a elite da performance no Angular
  todo = computed(() => this.tasks().filter(t => t.status === 'todo'));
  doing = computed(() => this.tasks().filter(t => t.status === 'doing'));
  done = computed(() => this.tasks().filter(t => t.status === 'done'));

  // Métodos para o Drag & Drop
  onDragOver(event: DragEvent) {
    event.preventDefault(); // Necessário para permitir o drop
  }

  onDrop(event: DragEvent, newStatus: Task['status']) {
    event.preventDefault();
    const taskId = event.dataTransfer?.getData('text/plain');
    if (taskId) {
      this.taskService.move(taskId, newStatus);
    }
  }
}