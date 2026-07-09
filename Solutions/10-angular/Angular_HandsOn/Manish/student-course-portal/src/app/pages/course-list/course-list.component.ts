import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { HighlightDirective } from '../../directives/highlight.directive';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course';

@Component({ selector: 'app-course-list', standalone: true, imports: [NgFor, NgIf, CourseCardComponent, HighlightDirective], templateUrl: './course-list.component.html' })
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  isLoading = true;
  selectedCourseId?: number;
  constructor(private courseService: CourseService) {}
  ngOnInit() { setTimeout(() => { this.courseService.list().subscribe(c => this.courses = c); this.isLoading = false; }, 1500); }
  trackByCourseId(index: number, course: Course) { return course.id; } // trackBy avoids re-rendering unchanged list items.
  onEnroll(courseId: number) { console.log('Enrolling in course: ' + courseId); this.selectedCourseId = courseId; this.courseService.enroll(courseId).subscribe(); }
}
