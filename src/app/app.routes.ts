import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LaporanComponent } from './laporan/laporan.component';
import { RiwayatLaporanComponent } from './riwayat-laporan/riwayat-laporan.component'; 
import { DashboardKepsekComponent } from './dashboard-kepsek/dashboard-kepsek.component'; 
import { DataLaporanComponent } from './data-laporan/data-laporan.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'laporan', component: LaporanComponent },
  { path: 'riwayat', component: RiwayatLaporanComponent }, 
  { path: 'data-laporan', component: DataLaporanComponent },
  { path: 'dashboard-kepsek', component: DashboardKepsekComponent },
];