import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class Auth {
    static isLoggedIn = !!(localStorage.getItem("app_username") && localStorage.getItem("app_fullname"))

    constructor(private http: HttpClient) { }

    cekStatusLogin(): boolean{
        const valid = !!(localStorage.getItem("app_username") && localStorage.getItem("app_fullname"))
        Auth.isLoggedIn = valid
        return valid
    }

    doLogin(username: string, password: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('username', username);
        body.set('password', password);
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/login.php", urlEncodedData, { headers });
    }

    doLogout() {
        Auth.isLoggedIn = false;
        localStorage.removeItem("app_username")
        localStorage.removeItem("app_fullname")
    }
}
