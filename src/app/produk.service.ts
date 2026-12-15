import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Produk_Temp {
    id: number;
    toko_id: number,
    nama: string;
    kategori: string;
    harga_beli: number;
    harga_jual: number;
    stok: number;
    url: string;
    terjual: number;
}

@Injectable({
    providedIn: 'root'
})

export class ProdukService {
    constructor(private http: HttpClient) { }

    produkList(toko_id: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('toko_id', toko_id.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/produk_list.php", urlEncodedData, { headers });
    }

    tokoList(): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160424019/simobile/toko_list.php");
    }

    getProdukById(produk_id: number, toko_id: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('produk_id', produk_id.toString());
        body.set('toko_id', toko_id.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/get_produk_by_id.php", urlEncodedData, { headers });
    }

    getTokoById(toko_id: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('toko_id', toko_id.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/get_toko_by_id.php", urlEncodedData, { headers });
    }

    tambahProduk(nama: string, kategori: string, harga_beli: number, harga_jual: number, url: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('nama', nama);
        body.set('kategori', kategori);
        body.set('harga_beli', harga_beli.toString());
        body.set('harga_jual', harga_jual.toString());
        body.set('url', url);
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/tambah_produk.php", urlEncodedData, { headers })
    }

    editProduk(id: number, nama: string, kategori: string, harga_beli: number, harga_jual: number, url: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('nama', nama);
        body.set('kategori', kategori);
        body.set('harga_beli', harga_beli.toString());
        body.set('harga_jual', harga_jual.toString());
        body.set('url', url);
        body.set('produk_id', id.toString())
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/edit_produk.php", urlEncodedData, { headers })
    }

    hapusProduk(id: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('produk_id', id.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/hapus_produk.php", urlEncodedData, { headers });
    }

    editStok(produk_id: number, toko_id: number, stok: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('produk_id', produk_id.toString());
        body.set('toko_id', toko_id.toString());
        body.set('stok', stok.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/edit_stok.php", urlEncodedData, { headers });
    }

    kurangiStok(produk_id: number, toko_id: number, jumlah: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('produk_id', produk_id.toString());
        body.set('toko_id', toko_id.toString());
        body.set('jumlah', jumlah.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/kurangi_stok.php", urlEncodedData, { headers });
    }

    findProdukUrl(namaProduk: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('nama', namaProduk);
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/find_produk_url.php", urlEncodedData, { headers });
    }

    uploadImage(p_name: string, p_base64: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name.toString());
        body.set('base64', p_base64.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/upload_image.php", urlEncodedData, { headers });
    }

}

