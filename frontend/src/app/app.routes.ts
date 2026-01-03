import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { LoginComponent } from './components/login/login';
import { SignupComponent } from './components/signup/signup';
import { ListingComponent } from './components/listing/listing';
import { UnitDetailComponent } from './components/detail/detail';
import { DashboardComponent as UserDashboardComponent } from './components/dashboard/dashboard';
import { DashboardComponent as AdminDashboardComponent } from './components/admin/dashboard/dashboard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'signup', component: SignupComponent },
    { path: 'properties', component: ListingComponent },
    { path: 'properties/:id', component: UnitDetailComponent },
    { path: 'dashboard', component: UserDashboardComponent },
    {
        path: 'admin',
        children: [
            { path: 'dashboard', component: AdminDashboardComponent, canActivate: [adminGuard] },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },
    { path: '**', redirectTo: '' }
];
