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
    stock: number;
    url: string;
    terjual: number;
}

@Injectable({
    providedIn: 'root'
})

export class ProdukService {
    constructor(private http: HttpClient) { }

    /*produkList: Produk_Temp[] = [
        { id: 1, nama: 'Beras Premium 5kg', kategori: 'Sembako', harga_beli: 58000, harga_jual: 65000, stock: 15, url: 'https://order.lottemart.co.id/_next/image?url=https%3A%2F%2Fcoreimages.lottemart.co.id%2Ford%2F06%2F1092483000&w=1920&q=75', terjual: 0 },
        { id: 2, nama: 'Minyak Goreng 2L', kategori: 'Sembako', harga_beli: 32000, harga_jual: 35000, stock: 0, url: 'https://down-id.img.susercontent.com/file/sg-11134201-23020-acjeupfkvinv60', terjual: 0 },
        { id: 3, nama: 'Gula Pasir 1kg', kategori: 'Sembako', harga_beli: 13500, harga_jual: 15000, stock: 5, url: 'https://pasarsegar.co.id/wp-content/uploads/2022/12/71faa2b0-05e0-4263-aa67-2b4b12ec9a95_Gulaku-Gula-Pasir-1-kg-11-1.jpeg', terjual: 0 },
        { id: 4, nama: 'Telur Ayam 1kg', kategori: 'Sembako', harga_beli: 25000, harga_jual: 28000, stock: 10, url: 'https://i0.wp.com/raisa.aeonstore.id/wp-content/uploads/2023/08/300605.png?fit=1080%2C1080&ssl=1', terjual: 0 },
        { id: 5, nama: 'Indomie Goreng', kategori: 'Makanan', harga_beli: 2500, harga_jual: 3000, stock: 10, url: 'https://image.astronauts.cloud/product-images/2026/7/IndomieGorengSpesial_414accae-05bf-440a-b59f-b9b621dc486c_900x900.png', terjual: 0 },
        { id: 6, nama: 'Susu UHT 1L', kategori: 'Minuman', harga_beli: 15500, harga_jual: 18000, stock: 25, url: 'https://www.static-src.com/siva/asset/09_2024/SusuUHT-Ultra.jpg', terjual: 0 },
        { id: 7, nama: 'Kopi Bubuk 200g', kategori: 'Minuman', harga_beli: 12000, harga_jual: 15000, stock: 8, url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYe34SD95nAz2uQ_V0CQ5NCXON5h3yunmKO_P6kejS9cB2-UAygBH8o6sv&s=10', terjual: 0 },
        { id: 8, nama: 'Teh Celup Kotak', kategori: 'Minuman', harga_beli: 5000, harga_jual: 7000, stock: 20, url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8p5Ohc3k7BJ1myF7kEdzQs-P0qkp9i4HsjLjxlDLFRSgP5vi7PcLC3O0&s=10', terjual: 0 },
        { id: 9, nama: 'Sabun Mandi Cair', kategori: 'Perlengkapan', harga_beli: 18000, harga_jual: 22000, stock: 12, url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNUrv4z41ICCZ13G9sViTtjxLWjetwpG6oQooAF_PLIzmqWAWIWYGNwuM&s=10', terjual: 0 },
        { id: 10, nama: 'Pasta Gigi 150g', kategori: 'Perlengkapan', harga_beli: 12000, harga_jual: 15000, stock: 15, url: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/102/MTA-173268282/pepsodent_pepsodent-pasta-gigi-ekonomis-150-g_full01.jpg', terjual: 0 }
    ];*/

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

