import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { VehicleService } from '../../core/services/vehicle.service';
import { Vehicle } from '../../core/models/vehicle.model';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  private vehicleService = inject(VehicleService);

  vehicles = signal<Vehicle[]>([]);

  totalVehicles = computed(() => this.vehicles().length);

  availableVehicles = computed(() =>
    this.vehicles().filter(vehicle => vehicle.available).length
  );

  unavailableVehicles = computed(() =>
    this.vehicles().filter(vehicle => !vehicle.available).length
  );

  averagePrice = computed(() => {
    const vehicles = this.vehicles();

    if (vehicles.length === 0) return 0;

    const totalPrice = vehicles.reduce(
      (sum, vehicle) => sum + vehicle.pricePerDay,
      0
    );

    return Math.round(totalPrice / vehicles.length);
  });

  ngOnInit(): void {
    this.vehicleService.getVehicles().subscribe({
      next: (data) => {
        this.vehicles.set(data);
      },
      error: (error) => {
        console.error('Error loading dashboard statistics:', error);
      }
    });
  }
}