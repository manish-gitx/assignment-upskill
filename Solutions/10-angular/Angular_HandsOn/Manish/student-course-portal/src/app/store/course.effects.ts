import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, switchMap } from 'rxjs';
import { CourseService } from '../services/course.service';
import { CourseActions } from './course.actions';

@Injectable()
export class CourseEffects {
  loadCourses$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CourseActions.loadCourses),
      switchMap(() => this.courseService.list().pipe(map(courses => CourseActions.loadCoursesSuccess({ courses }))))
    )
  );

  constructor(private actions$: Actions, private courseService: CourseService) {}
}
