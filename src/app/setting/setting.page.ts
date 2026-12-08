import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.page.html',
  styleUrls: ['./setting.page.scss'],
  standalone: false,
})
export class SettingPage implements OnInit {

  isDarkMode: boolean = false;

  constructor(private cdr:ChangeDetectorRef) { }

  ngOnInit() {
    this.isDarkMode = localStorage.getItem("app_dark_mode") === "true";
  }

  toggleTema(event: any){
    this.isDarkMode = event.detail.checked;
    localStorage.setItem("app_dark_mode", String(this.isDarkMode));

    if(this.isDarkMode){
      document.body.classList.add('dark');
    } else{
      document.body.classList.remove('dark');
    }
  }

}
