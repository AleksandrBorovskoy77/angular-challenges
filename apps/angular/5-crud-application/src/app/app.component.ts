import { Component, OnInit } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TodoStore } from './todo.store';
import { TodoItemComponent } from './TodoItem/todoItem.component';
import { TodoService } from './todoService.service';

@Component({
    imports: [MatProgressSpinnerModule, TodoItemComponent],
    selector: 'app-root',
    template: `
        @for (todo of todoStore.todos(); track todo.id) {
            <app-todoItem [todo]="todo"></app-todoItem>
            <br />
        }
    `,
})
export class AppComponent implements OnInit {
    constructor(
        private todoService: TodoService,
        public todoStore: TodoStore,
    ) {}

    ngOnInit(): void {
        this.todoService.getAll().subscribe((todos) => {
            this.todoStore.addAll(todos);
        });
    }
}
