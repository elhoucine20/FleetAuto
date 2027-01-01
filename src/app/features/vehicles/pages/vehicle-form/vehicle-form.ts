import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehicleService } from '../../../../core/services/vehicle.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-vehicle-form',
  imports: [ReactiveFormsModule],
  templateUrl: './vehicle-form.html',
  styleUrl: './vehicle-form.css',
})
export class VehicleForm implements OnInit{

  private fb = inject(FormBuilder);
  private vehicleService = inject(VehicleService);

  // Inject ActivatedRoute to get the route parameters
  private route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));

  // Variable to the success message
successMessage = signal<string>('');

  vehicleForm = this.fb.nonNullable.group({
    brand: ['',[Validators.required,Validators.minLength(2)]],
    model: ['',[Validators.required,Validators.minLength(2)]],
    category: ['',Validators.required],
    year: [2025,[Validators.required, Validators.min(1900)]],
    plateNumber: ['',Validators.required],
    pricePerDay: [0,[Validators.required, Validators.min(1)]],
    mileage: [0,[Validators.required, Validators.min(0)]],
    available: [true],
    image: ['',Validators.required]    
  });


  onSubmit(): void{

    if(this.vehicleForm.invalid){
      this.vehicleForm.markAllAsTouched();
      return;
    }
  // const newVehicle = this.vehicleForm.getRawValue();

const vehicleData = this.vehicleForm.getRawValue();

if (this.id > 0) {
  this.vehicleService.updateVehicle(this.id, {
    id: this.id,
    ...vehicleData
  }).subscribe({
    next: (vehicle) => {
      this.successMessage.set('Vehicle updated successfully!');
      console.log('Vehicle updated:', vehicle);
    },
    error: (error) => {
      console.error('Error updating vehicle:', error);
    }
  });

} else {
  this.vehicleService.addVehicle(vehicleData).subscribe({
    next: (vehicle) => {
      this.successMessage.set('Vehicle added successfully!');
      this.vehicleForm.reset({
        brand: '',
        model: '',
        category: '',
        year: 2025,
        plateNumber: '',
        pricePerDay: 0,
        mileage: 0,
        available: true,
        image: ''
      });
      console.log('Vehicle added:', vehicle);
    },
    error: (error) => {
      console.error('Error adding vehicle:', error);
    }
  });
}
  }

  ngOnInit(): void {
  if (this.id > 0) {
    this.vehicleService.getVehicleById(this.id).subscribe({
      next: (vehicle) => {
        this.vehicleForm.patchValue(vehicle);
      },
      error: (error) => {
        console.error('Error loading vehicle:', error);
      }
    });
  }
}

}
