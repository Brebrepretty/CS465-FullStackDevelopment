import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-card',
  imports: [],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {

  @Input() trip!: Trip;

  constructor(
    private router: Router,
    private tripData: TripData
  ) {}

  editTrip(trip: Trip): void {
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['/edit-trip']);
  }

  deleteTrip(trip: Trip): void {
    const confirmed = confirm(
      `Are you sure you want to delete ${trip.name}?`
    );

    if (!confirmed) {
      return;
    }

    this.tripData.deleteTrip(trip.code).subscribe({
      next: () => {
        alert('Trip deleted successfully.');
        window.location.reload();
      },
      error: (error) => {
        console.error('DELETE TRIP ERROR:', error);
        alert('Unable to delete trip.');
      }
    });
  }
}