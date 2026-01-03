import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Unit } from './unit';

export interface Booking {
    id: number;
    user_id: number;
    unit_id: number;
    requested_move_in_date: string;
    status: 'pending' | 'approved' | 'rejected' | 'cancelled';
    admin_comments?: string;
    created_at: string;
    updated_at?: string;

    // Flat fields from backend
    user_name?: string;
    user_email?: string;
    user_phone?: string;
    unit_number?: string;
    tower_name?: string;
    rent_amount?: number;

    unit?: Unit; // Optional nested if needed
}

@Injectable({
    providedIn: 'root'
})
export class BookingService {
    private apiUrl = 'http://localhost:5000/api/bookings';

    constructor(private http: HttpClient) { }

    createBooking(bookingData: any): Observable<any> {
        return this.http.post(this.apiUrl, bookingData);
    }

    getBookings(status?: string): Observable<Booking[]> {
        const params: any = {};
        if (status) {
            params.status = status;
        }
        return this.http.get<Booking[]>(this.apiUrl, { params });
    }

    getBooking(id: number): Observable<Booking> {
        return this.http.get<Booking>(`${this.apiUrl}/${id}`);
    }

    approveBooking(id: number): Observable<any> {
        return this.http.put(`${this.apiUrl}/${id}/approve`, {});
    }

    rejectBooking(id: number, comments: string): Observable<any> {
        return this.http.put(`${this.apiUrl}/${id}/reject`, { comments });
    }
}
