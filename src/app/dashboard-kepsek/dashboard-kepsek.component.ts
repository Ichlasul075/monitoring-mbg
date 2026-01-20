import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-dashboard-kepsek',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent],
  templateUrl: './dashboard-kepsek.component.html',
  styleUrl: './dashboard-kepsek.component.css'
})
export class DashboardKepsekComponent implements OnInit, OnDestroy {
  todayDateStr: string = '';
  private timer: any;
  isSidebarOpen = true;

  // DATA USER KEPALA SEKOLAH
  user = {
    name: 'Pak Bambang',
    role: 'Kepala Sekolah',
    photo: 'https://ui-avatars.com/api/?name=Pak+Bambang&background=random'
  };

  // DATA TABEL (Sesuai Screenshot)
  laporanList = [
    {
      tanggal: '17 Jan 2026',
      pelapor: 'Bu Rina (4A)',
      menu: 'Nasi Rendang',
      kategori: 'BASI/BERBAU',
      catatan: 'Daging tercium bau asam menyengat saat kotak dibuka siswa.',
      kategoriClass: 'bg-red-100 text-red-700'
    },
    {
      tanggal: '17 Jan 2026',
      pelapor: 'Pak Budi (1B)',
      menu: 'Nasi Rendang',
      kategori: 'PORSI KURANG',
      catatan: 'Nasi terlalu sedikit untuk ukuran anak kelas 1, lauk hanya suwiran kecil.',
      kategoriClass: 'bg-yellow-100 text-yellow-700'
    },
    {
      tanggal: '16 Jan 2026',
      pelapor: 'Bu Siti (5C)',
      menu: 'Soto Ayam',
      kategori: 'HIGIENITAS',
      catatan: 'Ditemukan sehelai rambut panjang di dalam kuah soto siswa a.n. Doni.',
      kategoriClass: 'bg-red-100 text-red-700'
    },
    {
      tanggal: '15 Jan 2026',
      pelapor: 'Pak Asep (2A)',
      menu: 'Pisang & Susu',
      kategori: 'KEMASAN RUSAK',
      catatan: '3 Kotak susu penyok dan bocor, siswa tidak mau minum.',
      kategoriClass: 'bg-yellow-100 text-yellow-700'
    }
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