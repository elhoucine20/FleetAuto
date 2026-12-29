import { Routes } from '@angular/router';
import {   VehicleList } from './features/vehicles/pages/vehicle-list/vehicle-list';
import { VehicleDetail } from './features/vehicles/pages/vehicle-detail/vehicle-detail';

export const routes: Routes = [
    {
        path: '',
        component: VehicleList
    },
    {
        path: 'vehicles/:id',
        component: VehicleDetail
    }
];
