import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { LucideAngularModule, Search, Filter, MapPin, BedDouble, Bath, Ruler, CheckCircle, Info } from 'lucide-angular';
import { FormsModule } from '@angular/forms';
import { UnitService, Unit } from '../../services/unit';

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
        private route: ActivatedRoute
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
}
