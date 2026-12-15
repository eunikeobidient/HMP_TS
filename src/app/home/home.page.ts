import { Component, ChangeDetectorRef } from '@angular/core';
import { ProdukService, Produk_Temp } from '../produk.service';
import { TransaksiService, RiwayatTransaksi } from '../transaksi.service';
import { Dexieservice } from '../dexieservice';
import { Auth } from '../auth';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  cabangTokoId: number = 1;
  listToko: any[] = [];
  listProduk: Produk_Temp[] = [];
  jumlahProduk: number = 0;
  riwayatTransaksi: RiwayatTransaksi[] = [];
  totalTransaksiHariIni: number = 0;
  produkTerlaris: any = null;
  sedangMemuat: boolean = false;
  pesanError: string = "";

  namaUser: string = "Bu Marni";
  tanggalHariIniText: string = "";

  get isOffline(): boolean {
    return this.authService.cekOffline();
  }

  constructor(
    private produkService: ProdukService,
    private transaksiService: TransaksiService,
    private cdr: ChangeDetectorRef,
    private dexie: Dexieservice,
    private authService: Auth
  ) { }

  ionViewWillEnter() {
    this.namaUser = localStorage.getItem("app_fullname") || "Bu Marni";
    const now = new Date();
    this.tanggalHariIniText = `${now.getDate()} ${this.transaksiService.showBulan(now.getMonth() + 1)} ${now.getFullYear()}`;
    this.muatToko();
    this.muatData();
  }

  muatToko() {
    if (this.authService.cekOffline()) {
      this.muatTokoDariCache();
      return;
    }

    this.produkService.tokoList().subscribe(
      (data) => {
        if (data.result !== "error") {
          this.listToko = data.map((t: any) => ({ ...t, id: Number(t.id) }));
          this.dexie.simpanCache("toko", this.listToko);
        }
        this.cdr.markForCheck();
      },
      () => {
        this.muatTokoDariCache();
      }
    );
  }

  async muatTokoDariCache() {
    const cacheToko = await this.dexie.ambilCache("toko");
    if (cacheToko) {
      this.listToko = cacheToko;
      this.cdr.markForCheck();
    }
  }

  muatData() {
    if (this.authService.cekOffline()) {
      this.muatDataDariCache();
      return;
    }

    const idCabang = Number(this.cabangTokoId);
    const idProdukQuery = idCabang === 0 ? 1 : idCabang;

    this.sedangMemuat = true;
    this.pesanError = "";

    this.produkService.produkList(idProdukQuery).subscribe(
      (data) => {
        if (data.result === "error") {
          this.listProduk = [];
        } else {
          this.listProduk = data;
          this.dexie.simpanCache("produk_" + idProdukQuery, data);
        }
        this.jumlahProduk = this.listProduk.length;

        this.transaksiService.riwayatTransaksi(idCabang).subscribe(
          (data2) => {
            this.sedangMemuat = false;
            if (data2.result === "error") {
              this.riwayatTransaksi = [];
            } else {
              this.riwayatTransaksi = data2;
              this.dexie.simpanCache("riwayat_transaksi_" + idCabang, data2);
            }
            this.totalTransaksiHariIni = this.hitungTotalTransaksiHariIni();
            this.produkTerlaris = this.hitungProdukTerlaris();
            this.cdr.markForCheck();
          },
          () => {
            this.sedangMemuat = false;
            this.muatDataDariCache();
          }
        );
      },
      () => {
        this.sedangMemuat = false;
        this.muatDataDariCache();
      }
    );
  }

  async muatDataDariCache() {
    const idCabang = Number(this.cabangTokoId);
    const idProdukQuery = idCabang === 0 ? 1 : idCabang;
    const cacheProduk = await this.dexie.ambilCache("produk_" + idProdukQuery);
    const cacheTransaksi = await this.dexie.ambilCache("riwayat_transaksi_" + idCabang);

    if (cacheProduk || cacheTransaksi) {
      this.pesanError = "";
      this.listProduk = cacheProduk || [];
      this.jumlahProduk = this.listProduk.length;
      this.riwayatTransaksi = cacheTransaksi || [];
      this.totalTransaksiHariIni = this.hitungTotalTransaksiHariIni();
      this.produkTerlaris = this.hitungProdukTerlaris();
    } else {
      this.listProduk = [];
      this.jumlahProduk = 0;
      this.riwayatTransaksi = [];
      this.totalTransaksiHariIni = 0;
      this.produkTerlaris = null;
      this.pesanError = "Gagal memuat data dan belum ada data tersimpan. Periksa koneksi internet Anda.";
    }
    this.cdr.markForCheck();
  }

  hitungTotalTransaksiHariIni(): number {
    const now = new Date();
    const tglHariIni = now.getDate();
    const blnHariIni = now.getMonth() + 1;
    const thnHariIni = now.getFullYear();

    let totalUang = 0;
    for (let transaksi of this.riwayatTransaksi) {
      if (Number(transaksi.tanggal) === tglHariIni && Number(transaksi.bulan) === blnHariIni && Number(transaksi.tahun) === thnHariIni) {
        totalUang += Number(transaksi.harga_total);
      }
    }
    return totalUang;
  }

  hitungProdukTerlaris(): any {
    const now = new Date();
    const tglHariIni = now.getDate();
    const blnHariIni = now.getMonth() + 1;
    const thnHariIni = now.getFullYear();

    let rekapTerjual: { [key: string]: number } = {};
    let rekapUrl: { [key: string]: string } = {};

    for (let transaksi of this.riwayatTransaksi) {
      if (Number(transaksi.tanggal) === tglHariIni && Number(transaksi.bulan) === blnHariIni && Number(transaksi.tahun) === thnHariIni) {
        for (let item of (transaksi.list_produk || [])) {
          if (rekapTerjual[item.nama]) {
            rekapTerjual[item.nama] += Number(item.quantity);
          } else {
            rekapTerjual[item.nama] = Number(item.quantity);
            rekapUrl[item.nama] = item.url;
          }
        }
      }
    }

    let qtyTerbanyak = 0;
    let namaTerlaris = "";

    for (let namaProduk in rekapTerjual) {
      if (rekapTerjual[namaProduk] > qtyTerbanyak) {
        qtyTerbanyak = rekapTerjual[namaProduk];
        namaTerlaris = namaProduk;
      }
    }

    if (namaTerlaris !== "") {
      return {
        nama: namaTerlaris,
        jumlah: qtyTerbanyak,
        url: rekapUrl[namaTerlaris] || 'https://placehold.co/600x400/png'
      };
    }
    return null;
  }
}