import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-data-laporan',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent],
  templateUrl: './data-laporan.component.html',
  styleUrl: './data-laporan.component.css'
})
export class DataLaporanComponent implements OnInit, OnDestroy {
  todayDateStr: string = '';
  private timer: any;
  isSidebarOpen = true;

  // Variabel untuk Modal
  selectedLaporan: any = null; // Data laporan yang sedang dilihat

  user = {
    name: 'Pak Bambang',
    role: 'Kepala Sekolah',
    photo: 'https://ui-avatars.com/api/?name=Pak+Bambang&background=random'
  };

  laporanList = [
    {
      tanggal: '17 Jan 2026', waktu: '09:55', kelas: '5C', pelapor: 'Bu Siti',
      menu: 'Nasi Rendang Sapi', status: 'KOMPLAIN', statusClass: 'text-red-600', dotClass: 'bg-red-600',
      masalah: 'Basi / Berbau',
      catatan: 'Saat kotak dibuka, nasi mengeluarkan bau asam dan berlendir. Siswa dilarang makan.',
      foto: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c' // Placeholder foto makanan
    },
    {
      tanggal: '17 Jan 2026', waktu: '10:05', kelas: '4A', pelapor: 'Pk. Syadda',
      menu: 'Nasi Rendang Sapi', status: 'LAYAK', statusClass: 'text-green-600', dotClass: 'bg-green-600',
      masalah: '-',
      catatan: 'Rasa enak, porsi pas.',
      foto: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641'
    },
    // ... data lainnya ...
  ];

  ngOnInit() {
    this.updateTime();
    this.timer = setInterval(() => this.updateTime(), 1000);
  }

  ngOnDestroy() { if (this.timer) clearInterval(this.timer); }

  updateTime() {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    this.todayDateStr = new Intl.DateTimeFormat('id-ID', options).format(new Date());
  }

  // FUNGSI MEMBUKA MODAL
  openModal(item: any) {
    this.selectedLaporan = item;
  }

  // FUNGSI MENUTUP MODAL
  closeModal() {
    this.selectedLaporan = null;
  }
}