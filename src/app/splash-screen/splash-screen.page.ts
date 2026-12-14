import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { Auth } from '../auth';

@Component({
  selector: 'app-splash-screen',
  templateUrl: './splash-screen.page.html',
  styleUrls: ['./splash-screen.page.scss'],
  standalone: false,
})
export class SplashScreenPage implements OnInit {

  constructor(private router: Router, private animationCtrl: AnimationController) { }

  ngOnInit() {
  }

  ionViewDidEnter(){
    this.jalankanAnimasi();
  }
  
  async jalankanAnimasi() {
    const bumperScreen = document.querySelector('#bumperScreen') as HTMLElement;
    const bumperLogo = document.querySelector('#bumperLogo') as HTMLElement;
    const bumperTitle = document.querySelector('#bumperTitle') as HTMLElement;

    const isDark = document.body.classList.contains('dark') || localStorage.getItem('app_dark_mode') === 'true';
    const targetBg = isDark ? '#121212' : '#ffffff';
    const targetLogoColor = isDark ? '#ffffff' : 'var(--ion-color-primary)';
    const targetTitleColor = isDark ? '#ffffff' : '#000000';

    const bgAnim = this.animationCtrl.create()
      .addElement(bumperScreen)
      .duration(300)
      .delay(500)
      .keyframes([
        { offset: 0, background: 'var(--ion-color-primary)' },
        { offset: 1, background: targetBg }
      ]);

    const logoAnim = this.animationCtrl.create()
      .addElement(bumperLogo)
      .duration(300)
      .delay(500)
      .keyframes([
        { offset: 0, color: '#ffffff' },
        { offset: 1, color: targetLogoColor }
      ]);

    const titleAnim = this.animationCtrl.create()
      .addElement(bumperTitle)
      .duration(300)
      .delay(500)
      .keyframes([
        { offset: 0, color: '#ffffff' },
        { offset: 1, color: targetTitleColor }
      ]);

    const animasiWarna = this.animationCtrl.create().addAnimation([bgAnim, logoAnim, titleAnim]);
    await animasiWarna.play();

    const fadeOutAnim = this.animationCtrl.create()
      .addElement(bumperScreen)
      .duration(500)
      .delay(300)
      .keyframes([ 
        { offset: 0, opacity: '1' },
        { offset: 1, opacity: '0' }
      ]);

    await fadeOutAnim.play();

    if(localStorage.getItem("app_username") && localStorage.getItem("app_fullname")){
      Auth.isLoggedIn = true;
      this.router.navigate(['/home'], { replaceUrl: true });
    } else if(!navigator.onLine) {
      Auth.isLoggedIn = false;
      this.router.navigate(['/offline'], { replaceUrl: true });
    } else{
      Auth.isLoggedIn = false;
      this.router.navigate(['/login'], { replaceUrl: true })
    }
  }
}
