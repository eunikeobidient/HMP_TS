import { Injectable } from '@angular/core';
import { Produk_Temp } from './produk.service';

export interface ItemKeranjang {
    produkId: number;
    tokoId: number;
    nama: string;
    harga_jual: number;
    qty: number;
    stokMaksimal: number;
    url: string;
}

@Injectable({
    providedIn: 'root'
})

export class KeranjangService {
    listKeranjang: ItemKeranjang[] = [];

    constructor() {
        const dataString = localStorage.getItem("app_keranjang");
        this.listKeranjang = dataString ? JSON.parse(dataString) : [];
    }

    simpanKeranjang() {
        localStorage.setItem("app_keranjang", JSON.stringify(this.listKeranjang));
    }

    cekItemDiKeranjang(produkId: number): number {
        for (let i = 0; i < this.listKeranjang.length; i++) {
            if (this.listKeranjang[i].produkId === produkId) {
                return i;
            }
        }
        return -1;
    }

    tambahItem(produk: Produk_Temp) {
        if (Number(produk.stok) > 0) {
            const newKeranjang: ItemKeranjang = {
                produkId: Number(produk.id),
                tokoId: Number(produk.toko_id),
                nama: produk.nama,
                harga_jual: Number(produk.harga_jual),
                qty: 1,
                stokMaksimal: Number(produk.stok),
                url: produk.url
            };
            this.listKeranjang.push(newKeranjang);
            this.simpanKeranjang();
        }
    }

    hapusItem(produkId: number) {
        const indexItem = this.cekItemDiKeranjang(produkId);
        if (indexItem !== -1) {
            this.listKeranjang.splice(indexItem, 1);
            this.simpanKeranjang();
        }
    }

    tambahQty(produkId: number) {
        const indexItem = this.cekItemDiKeranjang(produkId);
        if (indexItem !== -1) {
            if (this.listKeranjang[indexItem].qty < this.listKeranjang[indexItem].stokMaksimal) {
                this.listKeranjang[indexItem].qty++;
                this.simpanKeranjang();
            }
        }
    }

    kurangQty(produkId: number) {
        const indexItem = this.cekItemDiKeranjang(produkId);
        if (indexItem !== -1) {
            this.listKeranjang[indexItem].qty--;
            if (this.listKeranjang[indexItem].qty <= 0) {
                this.listKeranjang.splice(indexItem, 1);
            }
            this.simpanKeranjang();
        }
    }

    kosongkanKeranjang() {
        this.listKeranjang.splice(0, this.listKeranjang.length);
        this.simpanKeranjang();
    }

    getQty(produkId: number): number {
        const indexItem = this.cekItemDiKeranjang(produkId);
        if (indexItem !== -1) {
            return this.listKeranjang[indexItem].qty;
        } else {
            return 0;
        }
    }

    // cabang asal produk yg ada di keranjang (0 jika keranjng kosong)
    getTokoId(): number {
        if (this.listKeranjang.length > 0) {
            return this.listKeranjang[0].tokoId;
        }
        return 0;
    }

    hitungTotalHarga(): number {
        let total = 0;
        for (let i = 0; i < this.listKeranjang.length; i++) {
            total += this.listKeranjang[i].harga_jual * this.listKeranjang[i].qty;
        }
        return total;
    }

    hitungTotalJenisItem(): number {
        return this.listKeranjang.length;
    }

    hitungTotalQuantity(): number {
        let total = 0;
        for (let i = 0; i < this.listKeranjang.length; i++) {
            total += this.listKeranjang[i].qty
        }
        return total;
    }
}