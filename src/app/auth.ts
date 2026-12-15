import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class Auth {
    isLoggedIn: boolean = false;
    isOffline: boolean = !navigator.onLine;

    private apiUrl = 'https://ubaya.fun/hybrid/160424019/simobile/login.php';

    constructor(private http: HttpClient){
        this.cekStatusLogin();
        this.cekOffline();

        window.addEventListener('online', () => {
            this.isOffline = false;
        });

        window.addEventListener('offline', () => {
            this.isOffline = true;
        });
    }

    cekOffline(): boolean{
        this.isOffline = !navigator.onLine;
        return this.isOffline;
    }

    cekStatusLogin(): boolean{
        const username = localStorage.getItem('app_username');
        const fullname = localStorage.getItem('app_fullname');

        if(username && fullname){
            this.isLoggedIn = true;
            return true;
        } else{
            this.isLoggedIn = false;
            return false;
        }
    }

    doLogin(username: string, password: string): Observable<any>{
        const headers = new HttpHeaders({'Content-Type': 'application/x-www-form-urlencoded'});
        const body = new URLSearchParams();
        body.set("username", username);
        body.set("password", password);

        return this.http.post(this.apiUrl, body.toString(), {headers});
    }

    simpanSesi(username: string, fullname: string){
        localStorage.setItem('app_username', username);
        localStorage.setItem('app_fullname', fullname);
        this.isLoggedIn = true;
    }

    doLogout(){
        localStorage.removeItem('app_username');
        localStorage.removeItem('app_fullname');
        this.isLoggedIn = false;
    }
}
