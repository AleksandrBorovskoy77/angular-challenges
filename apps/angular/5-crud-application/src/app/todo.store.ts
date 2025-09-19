import { Injectable, signal } from '@angular/core';
import { TodoItem } from './todoItem.model';

@Injectable({
    providedIn: 'root',
})
export class TodoStore {
    todos = signal<TodoItem[]>([]);

    addAll(todos: TodoItem[]): void {
        this.todos.set([...this.todos(), ...todos]);
    }

    update(updated: TodoItem): void {
        const index = this.todos().findIndex((t) => t.id === updated.id);

        if (index !== -1) {
            this.todos.set(
                this.todos().map((t) => (t.id === updated.id ? updated : t)),
            );
        }
    }

    delete(deleted: TodoItem): void {
        this.todos.set(this.todos().filter((t) => t.id !== deleted.id));
    }
}
