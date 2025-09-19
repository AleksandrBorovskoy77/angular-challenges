import { Component, input, signal } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TodoStore } from '../todo.store';
import { TodoItem } from '../todoItem.model';
import { TodoService } from '../todoService.service';

@Component({
    selector: 'app-todoItem',
    template: `
        <div class="d-flex w-fit">
            {{ todo().title }}
            <button (click)="update(todo())">Update</button>
            <button (click)="remove(todo())">Delete</button>

            @if (loading()) {
                <div class="overlay"></div>
                <mat-spinner class="spinner" [diameter]="25"></mat-spinner>
            }
        </div>
    `,
    styleUrl: './todoItem.component.scss',
    imports: [MatProgressSpinnerModule],
})
export class TodoItemComponent {
    todo = input.required<TodoItem>();
    loading = signal<boolean>(false);

    constructor(
        private todoService: TodoService,
        public todoStore: TodoStore,
    ) {}

    update(todo: TodoItem): void {
        this.loading.set(true);

        this.todoService.update(todo).subscribe((updated) => {
            this.loading.set(false);
            this.todoStore.update(updated);
        });
    }

    remove(todo: TodoItem): void {
        this.loading.set(true);

        this.todoService.delete(todo).subscribe((deleted) => {
            this.loading.set(false);
        });

        this.todoStore.delete(todo);
    }
}
