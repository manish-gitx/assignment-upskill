import { Component } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';

@Component({ selector: 'app-enrollment-form', standalone: true, imports: [FormsModule, ReactiveFormsModule, NgIf, NgFor], templateUrl: './enrollment-form.component.html', styleUrl: './enrollment-form.component.css' })
export class EnrollmentFormComponent {
  submitted = false;
  reactiveForm = this.fb.group({ studentName: ['', [Validators.required, Validators.minLength(3)]], studentEmail: ['', [Validators.required, Validators.email]], courseId: [1, Validators.required], skills: this.fb.array([this.fb.control('Java')]) });
  constructor(private fb: FormBuilder) {}
  get skills() { return this.reactiveForm.get('skills') as FormArray; }
  addSkill() { this.skills.push(this.fb.control('')); }
  onSubmit(form: NgForm) { console.log(form.value, form.valid); this.submitted = !!form.valid; }
}
