
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Vehicle } from '../models/vehicle.model';
import { Observable } from 'rxjs';

@Injectable({
     providedIn: 'root'
})

export class VehicleService{

  constructor(private http: HttpClient) {}

   
  private apiUrl = 'http://localhost:3000/vehicles';

  getVehicles(): Observable<Vehicle[]>{
    return this.http.get<Vehicle[]>(this.apiUrl);
  }

  getVehicleById(id: number): Observable<Vehicle>{
    return this.http.get<Vehicle>(`${this.apiUrl}/${id}`);
  }


  // Ajouter un vehicule
addVehicle(vehicle: Omit<Vehicle, 'id'>): Observable<Vehicle> { // Omit<Vehicle, 'id'> signifie que l'objet vehicle ne doit pas contenir la propriete id
  return this.http.post<Vehicle>(this.apiUrl, vehicle);
}

// Modifier un vehicule
updateVehicle(id: number, vehicle: Vehicle): Observable<Vehicle> {
  return this.http.put<Vehicle>(`${this.apiUrl}/${id}`, vehicle);
}

// Modifier partiellement un vehicule
patchVehicle(id: number, vehicle: Partial<Vehicle>): Observable<Vehicle> {
  return this.http.patch<Vehicle>(`${this.apiUrl}/${id}`, vehicle);
}

// Supprimer un vehicule
deleteVehicle(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}
}
