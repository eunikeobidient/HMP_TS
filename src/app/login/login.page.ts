import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {

  constructor(private authService: Auth, private router: Router, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.checkLogin();
  }

  username: string = "";
  password: string = "";
  loggedInUser: any = {};

  loginGagal: boolean = false;
  sedangMemuat: boolean = false;
  pesanError: string = "";
  alertButtons = ['OK'];

  checkLogin() {
    if (localStorage.getItem("app_username") && localStorage.getItem("app_fullname")) {
      Auth.isLoggedIn = true;
      this.router.navigate(['/home']);
    }
  }

  login() {
    this.sedangMemuat = true;
    this.pesanError = "";
    this.authService.doLogin(this.username, this.password).subscribe(
      (data) => {
        this.sedangMemuat = false;
        if (data.result === 'success') {
          Auth.isLoggedIn = true;
          this.loginGagal = false;
          this.loggedInUser = data.data;
          localStorage.setItem("app_username", this.loggedInUser.username)
          localStorage.setItem("app_fullname", this.loggedInUser.fullname)
          this.router.navigate(['/home']);
          this.cdr.markForCheck();
        }
        else {
          Auth.isLoggedIn = false;
          this.loginGagal = true;
          this.cdr.markForCheck();
        }
      },
      (error) => {
        this.sedangMemuat = false;
        this.pesanError = "Gagal terhubung ke server. Periksa koneksi internet Anda.";
        this.cdr.markForCheck();
      }
    )
  }
}