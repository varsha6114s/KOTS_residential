import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { LucideAngularModule, Search, Filter, MapPin, BedDouble, Bath, Ruler, CheckCircle, Info } from 'lucide-angular';
import { FormsModule } from '@angular/forms';
import { UnitService, Unit } from '../../services/unit';
import { AuthService } from '../../services/auth';

@Component({
    selector: 'app-listing',
    standalone: true,
    imports: [CommonModule, RouterLink, LucideAngularModule, FormsModule],
    templateUrl: './listing.html',
})
export class ListingComponent implements OnInit {
    units: Unit[] = [];
    filteredUnits: Unit[] = [];
    loading = true;
    searchTerm = '';
    statusFilter = 'all';

    // Icons
    readonly Search = Search;
    readonly Filter = Filter;
    readonly MapPin = MapPin;
    readonly BedDouble = BedDouble;
    readonly Bath = Bath;
    readonly Ruler = Ruler;
    readonly CheckCircle = CheckCircle;
    readonly Info = Info;

    constructor(
        private unitService: UnitService,
        private cdr: ChangeDetectorRef,
        private route: ActivatedRoute,
        public authService: AuthService,
        private router: Router
    ) { }

    ngOnInit() {
        this.loadUnits();
        this.route.queryParams.subscribe(params => {
            if (params['search']) {
                this.searchTerm = params['search'];
                this.applyFilters();
            }
        });
    }

    loadUnits() {
        this.loading = true;
        this.unitService.getUnits().subscribe({
            next: (data) => {
                this.units = data;
                this.applyFilters();
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: (error) => {
                console.error('Error loading units', error);
                this.loading = false;
                this.cdr.detectChanges();
            }
        });
    }

    applyFilters() {
        this.filteredUnits = this.units.filter(unit => {
            const matchesSearch = !this.searchTerm ||
                (unit.title && unit.title.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
                (unit.address && unit.address.toLowerCase().includes(this.searchTerm.toLowerCase()));

            const matchesStatus = this.statusFilter === 'all' || unit.status === this.statusFilter;

            return matchesSearch && matchesStatus;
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
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1484154218962-a1c00207bf9a?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1512918760532-3cabe8c69516?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800',
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=800'
    ];

    getUnitImage(unitId: number): string {
        return this.imageUrls[unitId % this.imageUrls.length];
    }

    handleImageError(event: any) {
        event.target.src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800';
    }

    handleViewDetails(unitId: number) {
        console.log('Listing: handleViewDetails clicked', unitId);
        console.log('Listing: isLoggedIn?', this.authService.isLoggedIn());
        if (this.authService.isLoggedIn()) {
            this.router.navigate(['/properties', unitId]);
        } else {
            this.router.navigate(['/login']);
        }
    }

    logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}
