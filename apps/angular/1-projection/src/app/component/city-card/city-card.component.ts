import { NgOptimizedImage } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    OnInit,
} from '@angular/core';
import { CityStore } from '../../data-access/city.store';
import {
    FakeHttpService,
    randomCity,
} from '../../data-access/fake-http.service';
import { CardComponent } from '../../ui/card/card.component';

@Component({
    selector: 'app-city-card',
    template: `
        <app-card
            [list]="cities()"
            customClass="bg-light-blue"
            (onAdd)="addCity()"
            (onDelete)="deleteCity($event)">
            <img ngSrc="assets/img/city.png" width="200" height="200" />
        </app-card>
    `,
    imports: [CardComponent, NgOptimizedImage],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CityCardComponent implements OnInit {
    private http = inject(FakeHttpService);
    private store = inject(CityStore);

    cities = this.store.cities;

    ngOnInit(): void {
        this.http.fetchCities$.subscribe((c) => this.store.addAll(c));
    }

    addCity(): void {
        this.store.addOne(randomCity());
    }

    deleteCity(id: number): void {
        this.store.deleteOne(id);
    }
}
