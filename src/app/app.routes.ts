import { Routes } from '@angular/router';
import {   VehicleList } from './features/vehicles/pages/vehicle-list/vehicle-list';
import { VehicleDetail } from './features/vehicles/pages/vehicle-detail/vehicle-detail';
import { VehicleForm } from './features/vehicles/pages/vehicle-form/vehicle-form';
import { Dashboard } from './features/dashboard/dashboard';

export const routes: Routes = [
    {
        path: '',
        component: VehicleList
    },
    { 
        path: 'dashboard', component: Dashboard 
    },
    {
        path:'vehicles/new',
        component: VehicleForm
    },
    { 
        path: 'vehicles/edit/:id', 
        component: VehicleForm 
    },
    {
        path: 'vehicles/:id',
        component: VehicleDetail
    },
];
