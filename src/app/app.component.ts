import { Component } from '@angular/core';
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
  constructor(private authService: Auth, private router: Router) {
    defineCustomElements(window);
    if (localStorage.getItem("app_dark_mode") === "true") {
      document.body.classList.add('dark');
    }

    this.authService.cekStatusLogin()

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects
        const sudahLogin = this.authService.cekStatusLogin()
        const halamanBebas = url.startsWith('/splash-screen') || url.startsWith('/login') || url.startsWith('/peta-cabang') || url.startsWith('/offline');

        if (!sudahLogin && !halamanBebas) {
          this.router.navigate(['/login'], { replaceUrl: true });
        }
      }
    })
  }

  get isLoggedIn(): boolean {
    return Auth.isLoggedIn;
  }

  logout() {
    setTimeout(() => {
      this.authService.doLogout();
      window.location.replace('/login');
    }, 300);
  }
}