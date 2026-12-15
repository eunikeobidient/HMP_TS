import { ChangeDetectorRef, Component } from '@angular/core';
import { Auth } from './auth';
import { Router } from '@angular/router';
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

  isOffline: boolean = false;

  constructor(private authService: Auth, private router: Router, private cdr: ChangeDetectorRef){
    defineCustomElements(window);

    if(localStorage.getItem('app_dark_mode') === 'true'){
      document.body.classList.add('dark');
    }

    const sudahLogin = this.authService.cekStatusLogin();
    const isOffline = this.authService.cekOffline();

    if(!sudahLogin && isOffline){
      this.router.navigate(['/offline'], { replaceUrl: true });
    }

    window.addEventListener('offline', () => {
      if (!this.authService.isLoggedIn) {
        this.router.navigate(['/offline'], { replaceUrl: true });
      }
    });
  }

  get isLoggedIn(): boolean{
    return this.authService.isLoggedIn;
  }

  login(){
    if(this.authService.cekOffline()){
      this.router.navigate(['/offline'], { replaceUrl: true });
      return;
    }
    
    if(this.username.trim() === '' || this.password.trim() === ''){
      this.pesanError = 'Username dan password wajib diisi.';
      this.loginGagal = true;
      return;
    }

    this.sedangLogin = true;

    this.authService.doLogin(this.username, this.password).subscribe(
      (response: any) => {
        this.sedangLogin = false;
        if(response.result === 'success'){
          const fullname = response.data.fullname;
          this.authService.simpanSesi(this.username, fullname);
          this.username = '';
          this.password = '';
          this.showPassword = false;
          this.cdr.markForCheck();
        } else{
          this.pesanError = response.message;
          this.loginGagal = true;
        }
      },
      () => {
        this.sedangLogin = false;
        this.pesanError = 'Gagal terhubung ke server. Periksa koneksi internet Anda.';
        this.loginGagal = true;
      }
    )
  }

  logout(){
    this.authService.doLogout();
    this.username = '';
    this.password = '';
    this.showPassword = false;

    if (this.authService.cekOffline()) {
      this.router.navigate(['/offline'], { replaceUrl: true });
    }
  }

  get isSplashScreen(): boolean{
    const url = this.router.url;
    return url === '' || url === '/' || url.startsWith('/splash-screen');
  }
}