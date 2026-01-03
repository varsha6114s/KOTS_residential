import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Menu, X, MapPin, Search, Home, Zap, Shield, ChevronRight, Wifi, BedDouble, Bath, Ruler, Plus, Minus, ChevronDown, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-angular';
import { UnitService, Unit } from '../../services/unit';
import { AuthService } from '../../services/auth';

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
  readonly Plus = Plus;
  readonly Minus = Minus;
  readonly ChevronDown = ChevronDown;
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly Facebook = Facebook;
  readonly Instagram = Instagram;
  readonly Twitter = Twitter;

  faqs = [
    { question: 'What is the application process like?', answer: 'Our application process is completely digital. Simply select your desired unit, submit your details, and our team will verify your documents within 24 hours.', isOpen: false },
    { question: 'What are the common lease terms?', answer: 'We offer flexible lease terms ranging from 3 months to 12 months. Long-term leases come with additional benefits and lower monthly rental rates.', isOpen: false },
    { question: 'Can I renew my lease at the end of the term?', answer: 'Yes, existing residents get priority for lease renewals. You can request a renewal through your dashboard 60 days before your lease expires.', isOpen: false },
    { question: 'Is there any Commitment/Lock in period?', answer: 'The standard lock-in period is 3 months. However, this may vary based on specific promotional offers or lease duration chosen.', isOpen: false },
    { question: 'Can you renew or update only the lock in period?', answer: 'Lease terms are generally fixed, but we can discuss extensions on a case-by-case basis. Please contact our support team for assistance.', isOpen: false },
    { question: 'Are they any hidden charges?', answer: 'No hidden charges. The price you see includes rent, maintenance, and WiFi. Electricity is billed separately based on actual usage.', isOpen: false },
    { question: 'What is the difference between contract period and lock-in period?', answer: 'The contract period is the total duration of your stay. The lock-in period is the minimum time you must stay to avoid early termination penalties.', isOpen: false },
    { question: 'What happens if you terminate the contract during the Lock-In period?', answer: 'Terminating during the lock-in period may incur a penalty equivalent to the security deposit or one month’s rent, as per the agreement.', isOpen: false },
    { question: 'Is there any notice period to terminate the contract?', answer: 'Yes, residents are required to provide a 30-day notice period before vacating the property to ensure a smooth exit process.', isOpen: false },
    { question: 'Are there any painting charges or move out charges?', answer: 'Standard move-out cleaning and painting charges apply at the end of the lease to restore the unit for the next resident.', isOpen: false }
  ];

  toggleFaq(index: number) {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
  }

  constructor(
    private unitService: UnitService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    public authService: AuthService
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
    event.target.src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800'; // Fallback to a known safe image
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

  handleViewDetails(unitId: number) {
    console.log('Home: handleViewDetails clicked', unitId);
    console.log('Home: isLoggedIn?', this.authService.isLoggedIn());
    if (this.authService.isLoggedIn()) {
      console.log('Home: Navigating to properties');
      this.router.navigate(['/properties', unitId]);
    } else {
      console.log('Home: Navigating to login');
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
