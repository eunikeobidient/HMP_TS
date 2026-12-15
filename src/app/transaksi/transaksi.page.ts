import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RiwayatProduk, RiwayatTransaksi, TransaksiService } from '../transaksi.service';
import { ProdukService } from '../produk.service';
import { Dexieservice } from '../dexieservice';
import { Auth } from '../auth';

@Component({
  selector: 'app-transaksi',
  templateUrl: './transaksi.page.html',
  styleUrls: ['./transaksi.page.scss'],
  standalone: false,
})
export class TransaksiPage implements OnInit {
  jenisTampilan: string = "semua";
  filterBulan: number = 0;
  filterTahun: number = 0;
  riwayatTransaksi: RiwayatTransaksi[] = [];
  riwayatProduk: RiwayatProduk[] = [];
  daftarProdukPerBulan: any[] = [];
  daftarTahun: number[] = [];
  cabangTokoId: number = 0;
  listToko: any[] = [];

  sedangMemuat: boolean = false;
  pesanError: string = "";
  sedangMemuatProduk: boolean = false;
  pesanErrorProduk: string = "";

  get isOffline(): boolean {
    return this.authService.cekOffline();
  }

  constructor(
    private transaksiService: TransaksiService,
    private cdr: ChangeDetectorRef,
    private produkService: ProdukService,
    private dexie: Dexieservice,
    private authService: Auth
  ) { }

  ngOnInit() {
    for (let i = 0; i < 10; i++) {
      this.daftarTahun.push(2020 + i);
    }
  }

  ionViewWillEnter() {
    this.ambilSemuaTransaksi();
    this.filterRiwayatProduk();
    this.muatToko();
  }

  get listBulan(): any[] {
    return this.transaksiService.listBulan;
  }

  muatToko() {
    if (this.authService.cekOffline()) {
      this.muatTokoDariCache();
      return;
    }

    this.produkService.tokoList().subscribe(
      (data) => {
        if (data.result === 'error') {
          this.listToko = [];
        } else {
          this.listToko = data.map((t: any) => ({ ...t, id: Number(t.id) }));
          this.dexie.simpanCache("toko", this.listToko);
        }
        this.cdr.detectChanges();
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
    } else {
      this.pesanError = "Gagal memuat daftar cabang. Periksa koneksi internet Anda.";
      this.pesanErrorProduk = this.pesanError;
    }
    this.cdr.detectChanges();
  }

  cabangToko(nama_toko: string) {
    return nama_toko.trim().split(' ').pop();
  }

  ambilSemuaTransaksi() {
    if (this.authService.cekOffline()) {
      this.muatTransaksiDariCache();
      return;
    }

    const idCabang = Number(this.cabangTokoId);
    this.sedangMemuat = true;
    this.pesanError = "";
    this.transaksiService.riwayatTransaksi(idCabang).subscribe(
      (data) => {
        this.sedangMemuat = false;
        if (data.result === 'error') {
          this.riwayatTransaksi = [];
        } else {
          this.riwayatTransaksi = data;
          this.dexie.simpanCache("riwayat_transaksi_" + idCabang, data);
        }
        this.cdr.detectChanges();
      },
      () => {
        this.sedangMemuat = false;
        this.muatTransaksiDariCache();
      }
    );
  }

  async muatTransaksiDariCache() {
    const idCabang = Number(this.cabangTokoId);
    const cacheTransaksi = await this.dexie.ambilCache("riwayat_transaksi_" + idCabang);
    if (cacheTransaksi) {
      this.pesanError = "";
      this.riwayatTransaksi = cacheTransaksi;
    } else {
      this.riwayatTransaksi = [];
      this.pesanError = "Gagal memuat transaksi dan belum ada data tersimpan. Periksa koneksi internet Anda.";
    }
    this.cdr.detectChanges();
  }

  filterRiwayatProduk() {
    if (this.authService.cekOffline()) {
      this.muatRiwayatProdukDariCache();
      return;
    }

    const idCabang = Number(this.cabangTokoId);
    const cacheKey = `riwayat_produk_${idCabang}_${this.filterBulan}_${this.filterTahun}`;
    this.sedangMemuatProduk = true;
    this.pesanErrorProduk = "";

    this.transaksiService.showRiwayatProduk(this.filterBulan, this.filterTahun, idCabang).subscribe(
      (data) => {
        this.sedangMemuatProduk = false;
        if (data.result === "success") {
          this.riwayatProduk = data.data;
          this.dexie.simpanCache(cacheKey, data.data);
        } else {
          this.riwayatProduk = [];
        }
        this.kelompokkanProduk();
        this.cdr.detectChanges();
      },
      () => {
        this.sedangMemuatProduk = false;
        this.muatRiwayatProdukDariCache();
      }
    );
  }

  async muatRiwayatProdukDariCache() {
    const idCabang = Number(this.cabangTokoId);
    const cacheKey = `riwayat_produk_${idCabang}_${this.filterBulan}_${this.filterTahun}`;
    const cacheProduk = await this.dexie.ambilCache(cacheKey);
    if (cacheProduk) {
      this.pesanErrorProduk = "";
      this.riwayatProduk = cacheProduk;
      this.kelompokkanProduk();
    } else {
      this.riwayatProduk = [];
      this.daftarProdukPerBulan = [];
      this.pesanErrorProduk = "Gagal memuat riwayat produk. Periksa koneksi internet Anda.";
    }
    this.cdr.detectChanges();
  }

  kelompokkanProduk() {
    this.daftarProdukPerBulan = [];
    let lastBulan = 0;
    let lastTahun = 0;

    for (let produk of this.riwayatProduk) {
      if (Number(lastBulan) !== Number(produk.bulan) || Number(lastTahun) !== Number(produk.tahun)) {
        lastBulan = Number(produk.bulan);
        lastTahun = Number(produk.tahun);

        this.daftarProdukPerBulan.push({
          bulan: lastBulan,
          tahun: lastTahun,
          produkList: []
        });
      }

      let indeksTerakhir = this.daftarProdukPerBulan.length - 1;
      this.daftarProdukPerBulan[indeksTerakhir].produkList.push(produk);
    }
  }

  showHeaderBulanTahun(bulan: number, tahun: number): string {
    return this.showBulan(bulan) + " " + tahun;
  }

  showBulan(bulan: number): string {
    return this.transaksiService.showBulan(bulan);
  }

  isNewMonthYear(index: number): boolean {
    if (index === 0) return true;
    const prev = this.riwayatTransaksi[index - 1];
    const curr = this.riwayatTransaksi[index];
    return Number(prev.bulan) !== Number(curr.bulan) || Number(prev.tahun) !== Number(curr.tahun);
  }

  hapusFilterBulanTahun() {
    this.filterBulan = 0;
    this.filterTahun = 0;
    this.cabangTokoId = 0;
    this.filterRiwayatProduk();
    this.ambilSemuaTransaksi();
  }
}