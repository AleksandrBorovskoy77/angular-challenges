import { NgOptimizedImage } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    OnInit,
} from '@angular/core';
import {
    FakeHttpService,
    randStudent,
} from '../../data-access/fake-http.service';
import { StudentStore } from '../../data-access/student.store';
import { CardComponent } from '../../ui/card/card.component';

@Component({
    selector: 'app-student-card',
    template: `
        <app-card
            [list]="students()"
            customClass="bg-light-green"
            (onAdd)="addStudent()"
            (onDelete)="deleteStudent($event)">
            <img ngSrc="assets/img/student.webp" width="200" height="200" />
        </app-card>
    `,
    imports: [CardComponent, NgOptimizedImage],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentCardComponent implements OnInit {
    private http = inject(FakeHttpService);
    private store = inject(StudentStore);

    students = this.store.students;

    ngOnInit(): void {
        this.http.fetchStudents$.subscribe((s) => this.store.addAll(s));
    }

    addStudent(): void {
        this.store.addOne(randStudent());
    }

    deleteStudent(id: number): void {
        this.store.deleteOne(id);
    }
}
