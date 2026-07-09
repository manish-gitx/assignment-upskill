import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Course } from '../models/course';

export const CourseActions = createActionGroup({
  source: 'Courses',
  events: {
    'Load Courses': emptyProps(),
    'Load Courses Success': props<{ courses: Course[] }>(),
    'Enroll Course': props<{ courseId: number }>()
  }
});
