import { Component , computed, effect, OnInit,signal  } from '@angular/core';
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

  constructor(private vehicleService: VehicleService){
    effect(()=>{
      this.searchTerm();
      this.categoryFilter();
      this.sortOption();

      this.currentPage.set(1);
    })
  }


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


  // pagination signals
  currentPage = signal<number>(1);
  pageSize = signal<number>(6);

  totalPages = computed(()=>{
    return Math.ceil(this.filteredVehicles().length / this.pageSize())
  });


// Vehicules de la page actuelle
 currentVehicles = computed(() => {
   const start = (this.currentPage() - 1) * this.pageSize();
   const end = start + this.pageSize();
 
   return this.filteredVehicles().slice(start, end);
 });



 // delete vehicle method
 onDeleteVehicle(id: number): void {
  const confirmed = confirm('Are you sure you want to delete this vehicle?');

  if (!confirmed) {
    return;
  }

  this.vehicleService.deleteVehicle(id).subscribe({
    next: () => {
      this.vehicles.update(vehicles =>
        vehicles.filter(vehicle => vehicle.id !== id)
      );

      console.log('Vehicle deleted successfully');
    },
    error: (error) => {
      console.error('Error deleting vehicle:', error);
    }
  });
}
}
