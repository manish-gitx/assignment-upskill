import { createReducer, on } from '@ngrx/store';
import { Course } from '../models/course';
import { CourseActions } from './course.actions';

export interface CourseState {
  courses: Course[];
  selectedCourseId: number | null;
}

export const initialState: CourseState = {
  courses: [],
  selectedCourseId: null
};

export const courseReducer = createReducer(
  initialState,
  on(CourseActions.loadCoursesSuccess, (state, { courses }) => ({ ...state, courses })),
  on(CourseActions.enrollCourse, (state, { courseId }) => ({
    ...state,
    selectedCourseId: courseId,
    courses: state.courses.map(course => course.id === courseId ? { ...course, enrolled: true } : course)
  }))
);
