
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
}
