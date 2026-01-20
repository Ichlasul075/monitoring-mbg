import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-laporan',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent],
  templateUrl: './laporan.component.html',
  styleUrl: './laporan.component.css'
})
export class LaporanComponent implements OnInit, OnDestroy {
  // Tanggal Hari Ini (Untuk Header & Judul Form)
  todayDateStr: string = '';
  private timer: any;

  // Sidebar Logic
  isSidebarOpen = true;
  user = {
    name: 'Pak Mamat',
    role: 'Guru',
    photo: 'https://ui-avatars.com/api/?name=Pak+Mamat&background=EBF4FF&color=7F9CF5' 
  };

  constructor(private router: Router) {}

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

  // Aksi Tombol Batal
  onCancel() {
    this.router.navigate(['/dashboard']);
  }

  // Aksi Tombol Kirim (Dummy)
  onSubmit() {
    alert('Laporan berhasil dikirim!');
    this.router.navigate(['/dashboard']);
  }
}