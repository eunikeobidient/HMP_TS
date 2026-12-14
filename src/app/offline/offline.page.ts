import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-offline',
  templateUrl: './offline.page.html',
  styleUrls: ['./offline.page.scss'],
  standalone: false,
})
export class OfflinePage implements OnInit {
  pesanStatus: string = "";

  constructor(private router: Router, private authService: Auth) { }

  get sudahLogin(): boolean{
    return this.authService.cekStatusLogin();
  }

  cobaLagi(){
    this.pesanStatus = "";
    if(navigator.onLine){
      if(this.sudahLogin){
        this.router.navigate(['/home'], { replaceUrl: true });
      } else{
        this.router.navigate(['/login'], { replaceUrl: true });
      }
    } else{
      this.pesanStatus = "Perangkat masih dalam keadaan offline. Periksa Wi-Fi atau data seluler Anda.";
    }
  }
  
  bukaProdukOffline() {
    this.router.navigate(['/list-produk']);
  }

  ngOnInit() {
  }

}
