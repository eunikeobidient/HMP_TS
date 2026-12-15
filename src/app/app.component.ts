import { ChangeDetectorRef, Component } from '@angular/core';
import { Auth } from './auth';
import { NavigationEnd, Router } from '@angular/router';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  username: string = '';
  password: string = '';
  showPassword: boolean = false;

  sedangLogin: boolean = false;
  loginGagal: boolean = false;
  pesanError: string = 'Username atau password salah';
  public alertButtons = ['OK'];

  get isOffline(): boolean {
    return this.authService.cekOffline();
  }

  constructor(private authService: Auth, private router: Router, private cdr: ChangeDetectorRef) {
    defineCustomElements(window);

    if (localStorage.getItem('app_dark_mode') === 'true') {
      document.body.classList.add('dark');
    }

    const sudahLogin = this.authService.cekStatusLogin();

    if (!sudahLogin && this.isOffline) {
      this.router.navigate(['/offline'], { replaceUrl: true });
    }

    // Jika belum login dan mengakses/refresh URL halaman lain, arahkan ke /home (tampilan login)
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects;
        if (
          !this.authService.cekStatusLogin() &&
          !url.startsWith('/splash-screen') &&
          !url.startsWith('/offline') &&
          url !== '/home'
        ) {
          this.router.navigate(['/home'], { replaceUrl: true });
        }
      }
    });

    window.addEventListener('online', () => this.cdr.detectChanges());
    window.addEventListener('offline', () => {
      if (!this.authService.cekStatusLogin()) {
        this.router.navigate(['/offline'], { replaceUrl: true });
      }
      this.cdr.detectChanges();
    });
  }

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn;
  }

  login() {
    if (this.authService.cekOffline()) {
      this.router.navigate(['/offline'], { replaceUrl: true });
      return;
    }

    if (this.username.trim() === '' || this.password.trim() === '') {
      this.pesanError = 'Username dan password wajib diisi.';
      this.loginGagal = true;
      return;
    }

    this.sedangLogin = true;

    this.authService.doLogin(this.username, this.password).subscribe(
      (response: any) => {
        this.sedangLogin = false;
        if (response.result === 'success') {
          const fullname = response.data.fullname;
          this.authService.simpanSesi(this.username, fullname);
          this.username = '';
          this.password = '';
          this.showPassword = false;
          this.cdr.markForCheck();
        } else {
          this.pesanError = response.message;
          this.loginGagal = true;
        }
      },
      () => {
        this.sedangLogin = false;
        this.pesanError = 'Gagal terhubung ke server. Periksa koneksi internet Anda.';
        this.loginGagal = true;
      }
    );
  }

  logout() {
    this.authService.doLogout();
    this.username = '';
    this.password = '';
    this.showPassword = false;

    if (!navigator.onLine || this.authService.cekOffline()) {
      this.router.navigate(['/offline'], { replaceUrl: true });
    } else {
      this.router.navigate(['/home'], { replaceUrl: true });
    }
  }

  get isSplashScreen(): boolean {
    const url = this.router.url;
    return url === '' || url === '/' || url.startsWith('/splash-screen');
  }
}