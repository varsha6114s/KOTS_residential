import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';

export interface Unit {
  id: number;
  tower_id: number;
  tower_name?: string;
  unit_number: string;
  title: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  size_sqft: number;
  rent_amount: number;
  status: 'available' | 'booked' | 'maintenance' | 'occupied';
  description?: string;
  address?: string;
}

export interface Amenity {
  id: number;
  name: string;
  description: string;
  availability_hours: string;
  is_active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UnitService {
  private apiUrl = 'http://localhost:5000/api/units';
  private amenitiesUrl = 'http://localhost:5000/api/amenities';

  constructor(private http: HttpClient) { }

  getUnits(filters?: any): Observable<Unit[]> {
    console.log('UnitService: Fetching units...');
    return this.http.get<Unit[]>(this.apiUrl, { params: filters }).pipe(
      tap(data => console.log('UnitService: Received units', data)),
      catchError(error => {
        console.error('UnitService: Error fetching units', error);
        return throwError(() => error);
      })
    );
  }

  getUnit(id: number): Observable<Unit> {
    return this.http.get<Unit>(`${this.apiUrl}/${id}`).pipe(
      tap(data => console.log(`UnitService: Received unit ${id}`, data)),
      catchError(error => {
        console.error(`UnitService: Error fetching unit ${id}`, error);
        return throwError(() => error);
      })
    );
  }

  createUnit(unitData: any): Observable<any> {
    return this.http.post(this.apiUrl, unitData);
  }

  getAmenities(): Observable<Amenity[]> {
    return this.http.get<Amenity[]>(this.amenitiesUrl);
  }
}
