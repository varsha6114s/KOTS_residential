import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Unit } from './unit';

export interface Lease {
    id: number;
    user_id: number;
    unit_id: number;
    start_date: string;
    end_date: string;
    monthly_rent: number;
    security_deposit: number;
    status: 'active' | 'expired' | 'terminated';
    created_at: string;
    unit?: Unit;
}

export interface LeaseStats {
    total_leases: number;
    active_leases: number;
    expired_leases: number;
}

@Injectable({
    providedIn: 'root'
})
export class LeaseService {
    private apiUrl = '/api/leases';

    constructor(private http: HttpClient) { }

    getLeases(status?: string): Observable<Lease[]> {
        const params: any = {};
        if (status) {
            params.status = status;
        }
        return this.http.get<Lease[]>(this.apiUrl, { params });
    }

    getLease(id: number): Observable<Lease> {
        return this.http.get<Lease>(`${this.apiUrl}/${id}`);
    }

    getStats(): Observable<LeaseStats> {
        return this.http.get<LeaseStats>(`${this.apiUrl}/stats`);
    }
}
