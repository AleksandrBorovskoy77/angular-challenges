import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TodoItem } from './todoItem.model';

@Injectable({
    providedIn: 'root',
})
export class TodoService {
    constructor(private http: HttpClient) {}

    getAll(): Observable<TodoItem[]> {
        return this.http.get<TodoItem[]>(
            'https://jsonplaceholder.typicode.com/todos',
        );
    }

    update(todo: TodoItem): Observable<TodoItem> {
        return this.http.put<TodoItem>(
            `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
            JSON.stringify({
                userId: todo.userId,
                title: todo.title,
                completed: todo.completed,
            }),
            {
                headers: {
                    'Content-type': 'application/json; charset=UTF-8',
                },
            },
        );
    }

    delete(todo: TodoItem): Observable<TodoItem> {
        return this.http.delete<TodoItem>(
            `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
        );
    }
}
