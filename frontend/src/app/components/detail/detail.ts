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
        private authService: AuthService,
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

        this.bookingService.createBooking(bookingData).subscribe({
            next: () => {
                this.successMessage = 'Booking request submitted successfully! An admin will review it.';
                this.bookingLoading = false;
                this.showBookingForm = false;
            },
            error: (err) => {
                this.error = err.error?.error || 'Failed to submit booking request.';
                this.bookingLoading = false;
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
}
