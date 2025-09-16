import { Component, EventEmitter, input, Output } from '@angular/core';
import { ListItemComponent } from '../list-item/list-item.component';

@Component({
    selector: 'app-card',
    template: `
        <div
            class="testClass flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4"
            [class]="customClass()">
            <ng-content></ng-content>

            <section>
                @for (item of list(); track item) {
                    <app-list-item
                        [name]="item.displayName"
                        (onDelete)="deleteItem(item.id)"></app-list-item>
                }
            </section>

            <button
                class="rounded-sm border border-blue-500 bg-blue-300 p-2"
                (click)="addNewItem()">
                Add
            </button>
        </div>
    `,
    imports: [ListItemComponent],
})
export class CardComponent {
    readonly list = input<any[] | null>(null);
    readonly customClass = input('');

    @Output() readonly onDelete = new EventEmitter<number>();
    @Output() readonly onAdd = new EventEmitter<void>();

    addNewItem() {
        this.onAdd.emit();
    }

    deleteItem(id: number): void {
        this.onDelete.emit(id);
    }
}
