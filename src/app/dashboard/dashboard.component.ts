import { Component, OnInit, OnDestroy } from '@angular/core'; // Tambah OnInit, OnDestroy
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, OnDestroy {
  // Variabel untuk menyimpan waktu sekarang
  currentDate: Date = new Date();
  todayDateStr: string = '';
  
  // Variabel timer untuk 'jam' berjalan
  private timer: any;

  // Data User
  user = {
    name: 'Pak Mamat',
    role: 'Guru',
    photo: 'https://ui-avatars.com/api/?name=Pak+Mamat&background=EBF4FF&color=7F9CF5' 
  };

  // Riwayat Laporan
  riwayatLaporan = [
    {
      date: '16 Jan 2026',
      menu: 'Nasi Rendang',
      note: 'Rasa enak, porsi cukup.',
      status: 'Layak',
      statusClass: 'bg-green-100 text-green-700 ring-green-600/20',
      dotClass: 'bg-green-600'
    },
    {
      date: '14 Jan 2026',
      menu: 'Soto Ayam',
      note: 'Kuah sedikit asam/basi.',
      status: 'Komplain',
      statusClass: 'bg-red-100 text-red-700 ring-red-600/10',
      dotClass: 'bg-red-600'
    }
  ];

  isSidebarOpen = true;

  // 1. Saat komponen dimuat (Start Timer)
  ngOnInit() {
    this.updateTime(); // Jalan pertama kali
    
    // Update setiap 1 detik (1000 ms)
    this.timer = setInterval(() => {
      this.updateTime();
    }, 1000);
  }

  // 2. Saat komponen dihancurkan/pindah halaman (Stop Timer)
  ngOnDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  // 3. Fungsi Logika Update Waktu
  updateTime() {
    this.currentDate = new Date();
    
    // Format Manual ke Bahasa Indonesia: "Sabtu, 20 Januari 2026"
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    };
    // 'id-ID' kode untuk Indonesia
    this.todayDateStr = new Intl.DateTimeFormat('id-ID', options).format(this.currentDate);
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
}