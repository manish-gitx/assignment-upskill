import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { NgClass, NgIf, NgStyle, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { Course } from '../../models/course';
import { CreditLabelPipe } from '../../pipes/credit-label.pipe';

@Component({ selector: 'app-course-card', standalone: true, imports: [NgClass, NgIf, NgStyle, NgSwitch, NgSwitchCase, NgSwitchDefault, CreditLabelPipe], templateUrl: './course-card.component.html', styleUrl: './course-card.component.css' })
export class CourseCardComponent implements OnChanges {
  @Input({ required: true }) course!: Course;
  @Output() enrollRequested = new EventEmitter<number>();
  isExpanded = false;
  ngOnChanges(changes: SimpleChanges) { console.log('course changed', changes['course']?.previousValue, changes['course']?.currentValue); }
  get borderColor() { return this.course.gradeStatus === 'passed' ? 'green' : this.course.gradeStatus === 'failed' ? 'red' : 'grey'; }
  get cardClasses() { return { 'card--enrolled': !!this.course.enrolled, 'card--full': (this.course.credits ?? 0) >= 4, expanded: this.isExpanded }; }
}
