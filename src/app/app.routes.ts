import { Routes } from '@angular/router';
// import {   VehicleList } from './features/vehicles/pages/vehicle-list/vehicle-list';
// import { VehicleDetail } from './features/vehicles/pages/vehicle-detail/vehicle-detail';
// import { VehicleForm } from './features/vehicles/pages/vehicle-form/vehicle-form';
// import { Dashboard } from './features/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/vehicles/pages/vehicle-list/vehicle-list')
        .then(m => m.VehicleList)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
    path: 'vehicles/new',
    loadComponent: () =>
      import('./features/vehicles/pages/vehicle-form/vehicle-form')
        .then(m => m.VehicleForm)
  },
  {
    path: 'vehicles/edit/:id',
    loadComponent: () =>
      import('./features/vehicles/pages/vehicle-form/vehicle-form')
        .then(m => m.VehicleForm)
  },
  {
    path: 'vehicles/:id',
    loadComponent: () =>
      import('./features/vehicles/pages/vehicle-detail/vehicle-detail')
        .then(m => m.VehicleDetail)
  }
];