import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  editForm!: FormGroup;
  trip!: Trip;
  submitted = false;
  message = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripData: TripData
  ) {}

  ngOnInit(): void {

    const tripCode = localStorage.getItem('tripCode');

    if (!tripCode) {
      alert('Unable to find the selected trip.');
      this.router.navigate(['/trips']);
      return;
    }

    this.editForm = this.formBuilder.group({
      _id: [],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripData.getTrip(tripCode).subscribe({
      next: (value: Trip) => {

        this.trip = value;

        const formValue = {
          ...value,
          start: value.start
            ? value.start.substring(0, 10)
            : ''
        };

        this.editForm.patchValue(formValue);

        this.message = 'Trip ' + tripCode + ' retrieved.';
      },

      error: (error) => {
        console.error('GET TRIP ERROR:', error);
        this.message = 'Unable to retrieve trip.';
      }
    });
  }

  onSubmit(): void {

    this.submitted = true;

    if (this.editForm.valid) {

      this.tripData.updateTrip(this.editForm.value).subscribe({
        next: () => {
          this.message = 'Trip updated successfully!';

          setTimeout(() => {
            this.router.navigate(['/trips']);
          }, 500);
        },

        error: (error) => {
          console.error('UPDATE TRIP ERROR:', error);
          this.message = 'Unable to update trip.';
        }
      });
    }
  }

  get f() {
    return this.editForm.controls;
  }
}