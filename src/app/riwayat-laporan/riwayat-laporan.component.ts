import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-riwayat-laporan',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent],
  templateUrl: './riwayat-laporan.component.html',
  styleUrl: './riwayat-laporan.component.css'
})
export class RiwayatLaporanComponent implements OnInit, OnDestroy {
  todayDateStr: string = '';
  private timer: any;
  isSidebarOpen = true;
  
  user = {
    name: 'Pak Mamat',
    role: 'Guru',
    photo: 'https://ui-avatars.com/api/?name=Pak+Mamat&background=EBF4FF&color=7F9CF5' 
  };

  // Data Dummy 10 Item
  daftarRiwayat = [
    { date: '16 Jan 2026', menu: 'Nasi Rendang', note: 'Rasa enak, porsi cukup.', status: 'Layak', type: 'success' },
    { date: '15 Jan 2026', menu: 'Soto Ayam', note: 'Kuah sedikit asam/basi.', status: 'Komplain', type: 'danger' },
    { date: '14 Jan 2026', menu: 'Soto Ayam', note: 'Kuah sedikit asam/basi.', status: 'Komplain', type: 'danger' },
    { date: '13 Jan 2026', menu: 'Nasi Goreng', note: 'Rasa enak, porsi cukup.', status: 'Layak', type: 'success' },
  ];

  ngOnInit() {
    this.updateTime();
    this.timer = setInterval(() => this.updateTime(), 1000);
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }

  updateTime() {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    this.todayDateStr = new Intl.DateTimeFormat('id-ID', options).format(new Date());
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
}