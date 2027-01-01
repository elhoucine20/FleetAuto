import { Component,input, output } from '@angular/core';
import { Vehicle } from '../../../../core/models/vehicle.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-vehicle-card',
  imports: [RouterLink],
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.css',
})
export class VehicleCard {
   vehicle = input.required<Vehicle>();

   // id vers la parent component pour supprimer le vehicule
   deleteVehicle = output<number>();
}
