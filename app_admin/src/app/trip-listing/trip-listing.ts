import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-listing',
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripData]
})
export class TripListing implements OnInit {

  trips: Trip[] = [];

  constructor(
    private tripData: TripData,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (trips: Trip[]) => {
        this.trips = trips;

        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('TRIP API ERROR:', error);
      }
    });
  }
}