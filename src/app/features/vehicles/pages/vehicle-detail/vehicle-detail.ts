import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { VehicleService } from '../../../../core/services/vehicle.service';
import { Vehicle } from '../../../../core/models/vehicle.model';

@Component({
  selector: 'app-vehicle-detail',
  imports: [],
  templateUrl: './vehicle-detail.html',
  styleUrl: './vehicle-detail.css',
})
export class VehicleDetail implements OnInit {

  private route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));

  private vehicleService = inject(VehicleService);
  vehicle = signal<Vehicle | null>(null);


  ngOnInit():void{
    this.vehicleService.getVehicleById(this.id).subscribe({
      next : (data)=>{
        this.vehicle.set(data);
      },
      error : (error)=>{
        console.error('Erreur lors du chargement du véhicule',error);
      }
    })
  }

}
