import { Injectable } from '@angular/core';
import { ProdukService } from './produk.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RiwayatTransaksi {
    no_nota: string;
    toko_id: number;
    tanggal: number;
    customer: string;
    bulan: number;
    tahun: number;
    list_produk: DetailTransaksi[];
    harga_total: number;
    jenis_transaksi: string;
}

export interface RiwayatProduk {
    id: number;
    nama: string;
    quantity: number;
    bulan: number;
    tahun: number;
    url: string;
}

export interface DetailTransaksi {
    nama: string;
    harga_jual: number;
    url: string;
    quantity: number;
    subtotal: number;
}

@Injectable({
    providedIn: 'root'
})

export class TransaksiService {

    constructor(private produkService: ProdukService, private http: HttpClient) { }
    
    riwayatTransaksi(toko_id: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('toko_id', toko_id.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/riwayat_transaksi.php", urlEncodedData, { headers });
    }

    getTransaksiByNota(no_nota: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('no_nota', no_nota);
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/get_transaksi_by_nota.php", urlEncodedData, { headers });
    }

    tambahTransaksi(no_nota: string, toko_id: number, tanggal: number, customer: string, bulan: number,
        tahun: number, harga_total: number, jenis_transaksi: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('no_nota', no_nota);
        body.set('toko_id', toko_id.toString());
        body.set('tanggal', tanggal.toString());
        body.set('customer', customer);
        body.set('bulan', bulan.toString());
        body.set('tahun', tahun.toString());
        body.set('harga_total', harga_total.toString());
        body.set('jenis_transaksi', jenis_transaksi);
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/tambah_transaksi.php", urlEncodedData, { headers })
    }

    tambahProdukTransaksi(no_nota: string, toko_id: number, produk_id: number, quantity: number,
        subtotal: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('no_nota', no_nota);
        body.set('toko_id', toko_id.toString());
        body.set('produk_id', produk_id.toString());
        body.set('quantity', quantity.toString());
        body.set('subtotal', subtotal.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/tambah_produk_transaksi.php", urlEncodedData, { headers });
    }

    currentDate = new Date();

    listBulan = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Des"];

    showBulan(bulan: number): string {
        return this.listBulan[bulan - 1];
    }

    hitungJumlahTransaksiHariIni(toko_id: number): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('toko_id', toko_id.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/hitung_jumlah_transaksi_hari_ini.php", urlEncodedData, { headers });
    }

    tambahTotalTerjual(no_nota: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('no_nota', no_nota);
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/tambah_total_terjual.php", urlEncodedData, { headers });
    }


    showRiwayatProduk(bulan: number = 0, tahun: number = 0, toko_id: number = 0): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('toko_id', toko_id.toString());
        body.set('bulan', bulan.toString());
        body.set('tahun', tahun.toString());
        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160424019/simobile/show_riwayat_produk.php", urlEncodedData, { headers });
    }
}

