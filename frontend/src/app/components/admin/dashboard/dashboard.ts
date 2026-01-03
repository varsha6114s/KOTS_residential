import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Plus, Building, Users, Calendar, DollarSign, X } from 'lucide-angular';
import { AuthService, User } from '../../../services/auth';
import { UnitService, Unit } from '../../../services/unit';
import { BookingService, Booking } from '../../../services/booking';
import { LeaseService, Lease, LeaseStats } from '../../../services/lease';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  user: User | null = null;

  // Stats
  totalProperties = 0;
  activeTenants = 0;
  pendingRequests = 0;
  monthlyRevenue = 0;

  // Data
  recentBookings: Booking[] = [];

  // Modal State
  showAddUnitModal = false;
  newUnit = {
    tower_id: 1, // Default Tower A
    unit_number: '',
    floor: 1,
    bedrooms: 1,
    bathrooms: 1,
    size_sqft: 600,
    rent_amount: null as number | null,
    status: 'available',
    description: ''
  };

  towers = [
    { id: 1, name: 'Tower A' },
    { id: 2, name: 'Tower B' }
  ];

  // Register Lucide icons
  readonly Plus = Plus;
  readonly Building = Building;
  readonly Users = Users;
  readonly Calendar = Calendar;
  readonly DollarSign = DollarSign;
  readonly X = X;

  constructor(
    private authService: AuthService,
    private unitService: UnitService,
    private bookingService: BookingService,
    private leaseService: LeaseService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.user = this.authService.getCurrentUser();

    // Double check admin role
    if (!this.user || this.user.role !== 'admin') {
      this.router.navigate(['/']);
      return;
    }

    this.loadStats();
  }

  loadStats() {
    // 1. Total Properties
    this.unitService.getUnits().subscribe(units => {
      this.totalProperties = units.length;
      this.cdr.detectChanges();
    });

    // 2. Active Tenants (Lease Stats)
    this.leaseService.getStats().subscribe(stats => {
      this.activeTenants = stats.active_leases;
      this.cdr.detectChanges();
    });

    // 3. Pending Requests
    this.bookingService.getBookings('pending').subscribe(bookings => {
      this.pendingRequests = bookings.length;
      this.cdr.detectChanges();
    });

    // 4. Monthly Revenue (Active Leases Sum)
    this.leaseService.getLeases('active').subscribe(leases => {
      this.monthlyRevenue = leases.reduce((sum, lease) => sum + lease.monthly_rent, 0);
      this.cdr.detectChanges();
    });

    // 5. Recent Bookings (All)
    this.bookingService.getBookings().subscribe(bookings => {
      // Sort descending by ID or Date if not already
      this.recentBookings = bookings;
      this.cdr.detectChanges();
      // Note: backend sorts by created_at desc
    });
  }

  approveBooking(id: number) {
    if (!confirm('Are you sure you want to approve this booking? This will create a lease.')) return;

    this.bookingService.approveBooking(id).subscribe({
      next: () => {
        this.loadStats(); // Reload everything
      },
      error: (err) => {
        alert('Error approving booking: ' + (err.error?.error || 'Unknown error'));
      }
    });
  }

  rejectBooking(id: number) {
    const reason = prompt('Enter reason for rejection:');
    if (reason === null) return; // Cancelled

    this.bookingService.rejectBooking(id, reason || 'No reason provided').subscribe({
      next: () => {
        this.loadStats();
      },
      error: (err) => {
        alert('Error rejecting booking: ' + (err.error?.error || 'Unknown error'));
      }
    });
  }

  openAddUnitModal() {
    this.showAddUnitModal = true;
    // Reset form
    this.newUnit = {
      tower_id: 1,
      unit_number: '',
      floor: 1,
      bedrooms: 1,
      bathrooms: 1,
      size_sqft: 600,
      rent_amount: null,
      status: 'available',
      description: ''
    };
  }

  closeAddUnitModal() {
    this.showAddUnitModal = false;
  }

  submitNewUnit() {
    if (!this.newUnit.unit_number || !this.newUnit.rent_amount) {
      alert('Unit Number and Rent Amount are required');
      return;
    }

    this.unitService.createUnit(this.newUnit).subscribe({
      next: (response) => {
        alert('Unit created successfully!');
        this.closeAddUnitModal();
        this.loadStats(); // Refresh stats
      },
      error: (err) => {
        alert('Error creating unit: ' + (err.error?.error || 'Unknown error'));
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
