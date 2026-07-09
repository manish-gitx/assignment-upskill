import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({ selector: 'app-home', standalone: true, imports: [FormsModule, NgIf], templateUrl: './home.component.html' })
export class HomeComponent implements OnInit, OnDestroy {
  portalName = 'Student Course Portal';
  isPortalActive = true;
  searchTerm = '';
  message = '';
  coursesAvailable = 12;
  ngOnInit() { console.log('HomeComponent initialised - courses loaded'); }
  ngOnDestroy() { console.log('HomeComponent destroyed'); }
  onEnrollClick() { this.message = 'Enrollment opened!'; }
}
