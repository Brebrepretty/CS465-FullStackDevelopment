import { Routes } from '@angular/router';

import { Login } from './login/login';
import { TripListing } from './trip-listing/trip-listing';
import { EditTrip } from './edit-trip/edit-trip';
import { AddTrip } from './add-trip/add-trip';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: 'trips',
    component: TripListing,
    canActivate: [authGuard]
  },
  {
    path: 'add-trip',
    component: AddTrip,
    canActivate: [authGuard]
  },
  {
    path: 'edit-trip',
    component: EditTrip,
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];