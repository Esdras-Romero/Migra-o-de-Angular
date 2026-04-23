import { Component, EventEmitter, Output, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {

  private service = inject(TaskService);

  @Output() close = new EventEmitter<void>();
  @Input() editingTask: Task | null = null;

  title = '';
  due = '';
  level: 'low' | 'medium' | 'high' = 'low';
  desc = '';

  ngOnInit() {
    if (this.editingTask) {
      this.title = this.editingTask.title;
      this.due = this.editingTask.due;
      this.level = this.editingTask.level;
      this.desc = this.editingTask.desc;
    }
  }

  save() {
    if (!this.title || !this.due) return;

    if (this.editingTask) {
      this.service.update({
        ...this.editingTask,
        title: this.title,
        due: this.due,
        level: this.level,
        desc: this.desc
      });
    } else {
      this.service.add({
        id: Date.now().toString(),
        title: this.title,
        due: this.due,
        level: this.level,
        desc: this.desc,
        status: 'todo'
      });
    }

    this.close.emit();
  }

  cancel() {
    this.close.emit();
  }
}