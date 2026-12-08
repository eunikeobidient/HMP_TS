import { Component } from '@angular/core';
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
  constructor(private authService: Auth, private router: Router) {
    defineCustomElements(window);
    if(localStorage.getItem("app_dark_mode") === "true"){
      document.body.classList.add('dark');
    }
  }
  get isLoggedIn(): boolean{
    return Auth.isLoggedIn;
  }

  logout(){
    setTimeout(() => {
      this.authService.doLogout();
      window.location.replace('/login');
    }, 300);
  }
}
