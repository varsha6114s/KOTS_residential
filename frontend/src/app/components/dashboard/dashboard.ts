import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Home, Calendar, Settings, Search, MapPin, BedDouble, Bath, Ruler, CheckCircle, X, Shield, Zap, Clock } from 'lucide-angular';
import { AuthService, User } from '../../services/auth';
import { UnitService, Unit, Amenity } from '../../services/unit';
import { BookingService, Booking } from '../../services/booking';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  user: User | null = null;

  units: Unit[] = [];
  filteredUnits: Unit[] = [];
  myBookings: Booking[] = [];
  amenities: Amenity[] = [];

  loading = true;
  searchTerm = '';

  // Booking Modal
  showBookingModal = false;
  selectedUnit: Unit | null = null;
  moveInDate = '';
  submitting = false;

  // Register Lucide icons
  readonly Home = Home;
  readonly Calendar = Calendar;
  readonly Settings = Settings;
  readonly Search = Search;
  readonly MapPin = MapPin;
  readonly BedDouble = BedDouble;
  readonly Bath = Bath;
  readonly Ruler = Ruler;
  readonly CheckCircle = CheckCircle;
  readonly X = X;
  readonly Shield = Shield;
  readonly Zap = Zap;
  readonly Clock = Clock;

  constructor(
    private authService: AuthService,
    private unitService: UnitService,
    private bookingService: BookingService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.user = this.authService.getCurrentUser();
    if (!this.user) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadUnits();
  }

  loadData() {
    this.loading = true;
    console.log('Loading dashboard data...');

    // 1. Load Units (Existing)
    this.unitService.getUnits().subscribe({
      next: (data) => {
        try {
          this.units = data;
          this.applyFilters();
        } catch (e) {
          console.error('Error applying filters:', e);
          this.filteredUnits = this.units;
        }
        this.cdr.detectChanges();
      },
      error: (error) => console.error('Error loading units:', error)
    });

    // 2. Load My Bookings
    this.bookingService.getBookings().subscribe({
      next: (data) => {
        this.myBookings = data;
        console.log('My Bookings:', data);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error loading bookings:', err)
    });

    // 3. Load Amenities
    this.unitService.getAmenities().subscribe({
      next: (data) => {
        this.amenities = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error loading amenities:', err)
    });

    this.loading = false;
  }

  // Wrappers for template compatibility if needed
  loadUnits() { this.loadData(); }

  applyFilters() {
    this.filteredUnits = this.units.filter(unit => {
      const matchesSearch = !this.searchTerm ||
        (unit.title && unit.title.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
        (unit.address && unit.address.toLowerCase().includes(this.searchTerm.toLowerCase()));

      // Filter logic: maybe only available? Or show all but disable book if not available.
      // Home page showed all. I'll show all and verify status.
      return matchesSearch;
    });
  }

  openBookingModal(unit: Unit) {
    this.selectedUnit = unit;
    this.showBookingModal = true;
    this.moveInDate = ''; // Reset date
  }

  closeBookingModal() {
    this.showBookingModal = false;
    this.selectedUnit = null;
  }

  submitBooking() {
    if (!this.selectedUnit || !this.moveInDate) return;

    this.submitting = true;
    const bookingData = {
      unit_id: this.selectedUnit.id,
      requested_move_in_date: this.moveInDate
    };

    this.bookingService.createBooking(bookingData).subscribe({
      next: () => {
        alert('Booking requested successfully!');
        this.submitting = false;
        this.closeBookingModal();
      },
      error: (err) => {
        console.error('Booking Error:', err);
        const errorMsg = err.error?.error || JSON.stringify(err.error) || 'Unknown error';
        alert('Error creating booking: ' + errorMsg);
        this.submitting = false;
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

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
