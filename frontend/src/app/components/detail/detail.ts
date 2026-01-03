import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { LucideAngularModule, MapPin, BedDouble, Bath, Ruler, CheckCircle, ArrowLeft, Calendar } from 'lucide-angular';
import { FormsModule } from '@angular/forms';
import { UnitService, Unit } from '../../services/unit';
import { BookingService } from '../../services/booking';
import { AuthService } from '../../services/auth';

@Component({
    selector: 'app-detail',
    standalone: true,
    imports: [CommonModule, RouterLink, LucideAngularModule, FormsModule],
    templateUrl: './detail.html',
})
export class UnitDetailComponent implements OnInit {
    unit: Unit | null = null;
    loading = true;
    bookingLoading = false;
    error = '';
    successMessage = '';

    // Booking Form
    moveInDate = '';
    showBookingForm = false;

    // Icons
    readonly MapPin = MapPin;
    readonly BedDouble = BedDouble;
    readonly Bath = Bath;
    readonly Ruler = Ruler;
    readonly CheckCircle = CheckCircle;
    readonly ArrowLeft = ArrowLeft;
    readonly Calendar = Calendar;

    constructor(
        private route: ActivatedRoute,
        private unitService: UnitService,
        private bookingService: BookingService,
        public authService: AuthService,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit() {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.loadUnit(+params['id']);
            }
        });
    }

    loadUnit(id: number) {
        this.loading = true;
        this.unitService.getUnit(id).subscribe({
            next: (data) => {
                this.unit = data;
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: (err) => {
                this.error = 'Unit not found or error loading details.';
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    toggleBookingForm() {
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.showBookingForm = !this.showBookingForm;
    }

    submitBooking() {
        if (!this.unit || !this.moveInDate) return;

        this.bookingLoading = true;
        this.error = '';
        this.successMessage = '';

        const bookingData = {
            unit_id: this.unit.id,
            requested_move_in_date: this.moveInDate
        };

        console.log('Detail: submitBooking started', bookingData);
        this.bookingService.createBooking(bookingData).subscribe({
            next: (response) => {
                console.log('Detail: submitBooking success', response);
                this.successMessage = 'Booking request submitted successfully! An admin will review it.';
                this.bookingLoading = false;
                this.showBookingForm = false;
                this.cdr.detectChanges(); // Force update view
            },
            error: (err) => {
                console.error('Detail: submitBooking error', err);
                this.error = err.error?.error || 'Failed to submit booking request.';
                this.bookingLoading = false;
                this.cdr.detectChanges(); // Force update view
            }
        });
    }

    formatPrice(price: number): string {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);
    }
    // Curated list of high-quality apartment/house images
    private imageUrls = [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800', // Living Room
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800', // Modern Apartment
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800', // Living Space
        'https://images.unsplash.com/photo-1484154218962-a1c00207bf9a?auto=format&fit=crop&w=800', // Bedroom
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800', // Room
        'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=800', // Spacious
        'https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=800', // Living
        'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800', // Interior
        'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?auto=format&fit=crop&w=800', // Modern
        'https://images.unsplash.com/photo-1512918760532-3cabe8c69516?auto=format&fit=crop&w=800', // Modern Home
        'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=800', // Modern Room
        'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800', // Exterior
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=800'  // House
    ];

    getUnitImage(unitId: number): string {
        return this.imageUrls[unitId % this.imageUrls.length];
    }

    handleImageError(event: any) {
        event.target.src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800';
    }
}
