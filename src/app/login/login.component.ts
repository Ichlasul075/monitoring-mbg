import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Import Router
import { CommonModule } from '@angular/common'; // Import CommonModule (opsional tapi bagus)

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule], // Tambahkan modules jika perlu
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  // Inject Router supaya bisa pindah halaman
  constructor(private router: Router) {}

  onLogin() {
    // Di sini nanti logika cek password ke backend
    // Untuk sekarang, langsung arahkan ke dashboard
    console.log('Login berhasil, menuju dashboard...');
    this.router.navigate(['/dashboard']);
  }
}