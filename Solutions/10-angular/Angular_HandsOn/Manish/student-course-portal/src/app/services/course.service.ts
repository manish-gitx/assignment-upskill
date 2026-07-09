import { Injectable } from '@angular/core';
import { Course } from '../models/course';
import { of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private courses: Course[] = [
    { id: 1, name: 'Angular Fundamentals', code: 'NG101', credits: 3, gradeStatus: 'passed' },
    { id: 2, name: 'Spring Boot', code: 'SB201', credits: 4, gradeStatus: 'pending' },
    { id: 3, name: 'Database Systems', code: 'DB301', credits: 3, gradeStatus: 'failed' },
    { id: 4, name: 'React Basics', code: 'RE101', credits: 2, gradeStatus: 'passed' },
    { id: 5, name: 'Microservices', code: 'MS401', credits: 4, gradeStatus: 'pending' }
  ];
  list() { return of(this.courses); }
  enroll(id: number) { this.courses = this.courses.map(c => c.id === id ? { ...c, enrolled: true } : c); return of(id); }
}
