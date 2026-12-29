import { Component , OnInit,signal  } from '@angular/core';
import { Vehicle } from '../../../../core/models/vehicle.model';
import { VehicleService } from '../../../../core/services/vehicle.service';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';

@Component({
  selector: 'app-vehicle-list',
  imports: [VehicleCard],
  templateUrl: './vehicle-list.html',
  styleUrl: './vehicle-list.css',
})
export class VehicleList implements OnInit {

  // vehicles: Vehicle[] = []; 
  vehicles = signal<Vehicle[]>([]);

  //  signal pour gerer l'eatat de chargement des vehicles 
  loading = signal<boolean>(true);

  // errro message
  errorMessage = signal<string | null>(null);

  constructor(private vehicleService: VehicleService){}


  ngOnInit(): void {
    this.vehicleService.getVehicles().subscribe({
      next: (data)=>{
        // this.vehicles = data;
        this.vehicles.set(data);
        this.loading.set(false);
      },
      error:(error)=>{
        console.error('Erreur lors du chargement des vehicules',error);
        this.errorMessage.set('Impossible de charger les véhicules. Veuillez réessayer.');
        this.loading.set(false);
      }
    });
  }
}
