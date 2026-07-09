import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CourseState } from './course.reducer';

export const selectCourseState = createFeatureSelector<CourseState>('courses');
export const selectCourses = createSelector(selectCourseState, state => state.courses);
export const selectSelectedCourseId = createSelector(selectCourseState, state => state.selectedCourseId);
