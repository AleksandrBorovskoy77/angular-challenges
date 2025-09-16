import { Injectable } from '@angular/core';
import {
    incrementalNumber,
    rand,
    randCity,
    randCountry,
    randFirstName,
    randLastName,
    randNumber,
    randWord,
} from '@ngneat/falso';
import { map, timer } from 'rxjs';
import { City } from '../model/city.model';
import { Student } from '../model/student.model';
import { Teacher, subject } from '../model/teacher.model';

const factoryTeacher = incrementalNumber();

export const randTeacher = () => {
    const firstName = randFirstName();

    return {
        id: factoryTeacher(),
        firstName,
        lastName: randLastName(),
        subject: rand(subject),
        displayName: firstName,
    };
};

const teachers: Teacher[] = [
    randTeacher(),
    randTeacher(),
    randTeacher(),
    randTeacher(),
];

const factoryStudent = incrementalNumber();

export const randStudent = (): Student => {
    const firstName = randFirstName();

    return {
        id: factoryStudent(),
        firstName,
        lastName: randLastName(),
        mainTeacher: teachers[randNumber({ max: teachers.length - 1 })],
        school: randWord(),
        displayName: firstName,
    };
};

const students: Student[] = [
    randStudent(),
    randStudent(),
    randStudent(),
    randStudent(),
    randStudent(),
];

const factoryCity = incrementalNumber();

export const randomCity = (): City => {
    const name = randCity();

    return {
        id: factoryCity(),
        name,
        country: randCountry(),
        displayName: name,
    };
};

const cities = [randomCity(), randomCity(), randomCity()];

@Injectable({
    providedIn: 'root',
})
export class FakeHttpService {
    fetchTeachers$ = timer(500).pipe(map(() => teachers));
    fetchStudents$ = timer(500).pipe(map(() => students));
    fetchCities$ = timer(500).pipe(map(() => cities));
}
