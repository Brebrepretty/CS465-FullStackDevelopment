import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { AuthenticationService } from './authentication';

@Injectable({
  providedIn: 'root'
})
export class TripData {

  private http = inject(HttpClient);
  private authenticationService = inject(AuthenticationService);

  private apiBaseUrl = 'http://localhost:3000/api/trips';

  private getAuthHeaders(): HttpHeaders {
    const token = this.authenticationService.getToken();

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(
      this.apiBaseUrl
    );
  }

  getTrip(tripCode: string): Observable<Trip> {
    return this.http.get<Trip>(
      `${this.apiBaseUrl}/${tripCode}`
    );
  }

  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(
      this.apiBaseUrl,
      trip,
      {
        headers: this.getAuthHeaders()
      }
    );
  }

  updateTrip(trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiBaseUrl}/${trip.code}`,
      trip,
      {
        headers: this.getAuthHeaders()
      }
    );
  }

  deleteTrip(tripCode: string): Observable<any> {
    return this.http.delete(
      `${this.apiBaseUrl}/${tripCode}`,
      {
        headers: this.getAuthHeaders()
      }
    );
  }
}