import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.css']
})
export class TaskCardComponent {

  @Input({ required: true }) task!: Task;

  private service = inject(TaskService);

  // Drag start (ESSENCIAL)
  onDragStart(event: DragEvent) {
    event.dataTransfer?.setData('text/plain', this.task.id);
    event.dataTransfer!.effectAllowed = 'move';
  }

  delete() {
    this.service.delete(this.task.id);
  }

  move(status: Task['status']) {
    this.service.move(this.task.id, status);
  }

  // cor baseada na data (igual seu JS original)
  getColor(): string {
    const today = new Date();
    const due = new Date(this.task.due);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000*60*60*24));

    if (diff < 0) return 'bg-gray-400';
    if (diff <= 1) return 'bg-red-500';
    if (diff <= 3) return 'bg-orange-400';
    if (diff <= 7) return 'bg-yellow-300';
    return 'bg-green-400';
  }
}