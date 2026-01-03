import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Menu, X, MapPin, Search, Home, Zap, Shield, ChevronRight, Wifi, BedDouble, Bath, Ruler } from 'lucide-angular';
import { UnitService, Unit } from '../../services/unit';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  isMenuOpen = false;
  units: Unit[] = [];
  loading = true;
  searchTerm = '';

  // Register Lucide icons
  readonly Menu = Menu;
  readonly X = X;
  readonly MapPin = MapPin;
  readonly Search = Search;
  readonly Home = Home;
  readonly Zap = Zap;
  readonly Shield = Shield;
  readonly ChevronRight = ChevronRight;
  readonly Wifi = Wifi;
  readonly BedDouble = BedDouble;
  readonly Bath = Bath;
  readonly Ruler = Ruler;

  constructor(
    private unitService: UnitService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit() {
    this.unitService.getUnits({ status: 'available' }).subscribe({
      next: (data) => {
        this.units = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching units', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  searchUnits() {
    if (this.searchTerm.trim()) {
      this.router.navigate(['/properties'], { queryParams: { search: this.searchTerm } });
    } else {
      this.router.navigate(['/properties']);
    }
  }
}
