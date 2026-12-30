import { Component , computed, OnInit,signal  } from '@angular/core';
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

  // signal pour term de search
  searchTerm = signal<string>('');

  // signal pour le filtre par categorie
  categoryFilter = signal<string>('');

  // sort signal 
  sortOption = signal<string>('');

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

  filteredVehicles = computed(()=>{

    const search = this.searchTerm().toLocaleLowerCase().trim();
    const category = this.categoryFilter();
    const sortOption = this.sortOption();

    const result = this.vehicles().filter(vehicle =>{
      const matchesSearch =
      vehicle.brand.toLowerCase().includes(search) ||
      vehicle.model.toLowerCase().includes(search) ||
      vehicle.plateNumber.toLowerCase().includes(search);
    
    const matchesCategory = category  === '' || vehicle.category === category;

    return matchesSearch && matchesCategory;
  });

  result.sort((a,b)=>{
    if(sortOption === 'priceAsc'){
      return a.pricePerDay - b.pricePerDay;
    }else if(sortOption === 'priceDesc'){
      return b.pricePerDay - a.pricePerDay;
    }
    return 0;
  });
     return result;  
  });


  // computed pour les categories 
  categories = computed(()=>{
    return [...new Set(
      this.vehicles().map(vehicle => vehicle.category)
    )];
  });
}
