import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehicleService } from '../../../../core/services/vehicle.service';

@Component({
  selector: 'app-vehicle-form',
  imports: [ReactiveFormsModule],
  templateUrl: './vehicle-form.html',
  styleUrl: './vehicle-form.css',
})
export class VehicleForm {

  private fb = inject(FormBuilder);
  private vehicleService = inject(VehicleService);


  // Variable to the success message
  successMessage = '';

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
  const newVehicle = this.vehicleForm.getRawValue();

  this.vehicleService.addVehicle(newVehicle).subscribe({
    next: (vehicle) => {
      this.successMessage = 'Vehicle added successfully!';
      // this.vehicleForm.reset();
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
      console.log('Vehicle added successfully:', vehicle);
    },
    error: (error) => {
      console.error('Error adding vehicle:', error);
    }
  });
  }

}
