import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css',
  providers: [TripData]
})
export class AddTrip {

  newTrip: Trip = new Trip();
  message = '';

  constructor(private tripData: TripData) {}

  addTrip(): void {
    this.tripData.addTrip(this.newTrip).subscribe({
      next: (trip) => {
        console.log('TRIP ADDED:', trip);
        this.message = 'Trip added successfully!';
        this.newTrip = new Trip();
      },

      error: (error) => {
        console.error('ADD TRIP ERROR:', error);

        this.message =
          'Unable to add trip: ' +
          (error?.error?.message ||
           error?.error?.error ||
           error?.message ||
           'Unknown error');
      }
    });
  }
}