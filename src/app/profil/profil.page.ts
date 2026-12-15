import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss'],
  standalone: false,
})
export class ProfilPage implements OnInit {
  namaUser: string = "Bu Marni";

  constructor() { }

  ngOnInit() {
    this.namaUser = localStorage.getItem("app_fullname") || "Bu Marni";
  }

  ionViewWillEnter() {
    this.namaUser = localStorage.getItem("app_fullname") || "Bu Marni";
  }
}
