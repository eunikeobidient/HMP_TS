import { Component } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { RiwayatProduk, RiwayatTransaksi, TransaksiService } from '../transaksi.service';
import { ProdukService } from '../produk.service';

@Component({
  selector: 'app-transaksi',
  templateUrl: './transaksi.page.html',
  styleUrls: ['./transaksi.page.scss'],
  standalone: false,
})
export class TransaksiPage {
  jenisTampilan: string = "semua";
  filterBulan: number = 0;
  filterTahun: number = 0;
  riwayatTransaksi: RiwayatTransaksi[] = [];
  riwayatProduk: RiwayatProduk[] = [];
  daftarProdukPerBulan: any[] = [];
  daftarTahun: number[] = [];
  cabangTokoId: any = "0";
  listToko: any[] = [];

  // Tab "Transaksi"
  sedangMemuat: boolean = false;
  pesanError: string = "";
  // Tab "Produk"
  sedangMemuatProduk: boolean = false;
  pesanErrorProduk: string = "";

  constructor(
    private transaksiService: TransaksiService,
    private cdr: ChangeDetectorRef,
    private produkService: ProdukService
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
    this.produkService.tokoList().subscribe(
      (data) => {
        if (data.result === 'error') {
          this.listToko = [];
        } else {
          this.listToko = data;
        }
        this.cdr.detectChanges();
      },
      (error) => {
        this.pesanError = "Gagal memuat daftar cabang. Periksa koneksi internet Anda.";
        this.pesanErrorProduk = this.pesanError;
        this.cdr.detectChanges();
      }
    )
  }

  cabangToko(nama_toko: string) {
    return nama_toko.trim().split(' ').pop();
  }

  ambilSemuaTransaksi() {
    this.sedangMemuat = true;
    this.pesanError = "";
    this.transaksiService.riwayatTransaksi(this.cabangTokoId).subscribe(
      (data) => {
        this.sedangMemuat = false;
        if (data.result === 'error') {
          this.riwayatTransaksi = [];
        } else {
          this.riwayatTransaksi = data;
        }
        this.cdr.detectChanges();
      },
      (error) => {
        this.sedangMemuat = false;
        this.pesanError = "Gagal memuat transaksi. Periksa koneksi internet Anda.";
        this.cdr.detectChanges();
      }
    )
  }

  filterRiwayatProduk() {
    this.sedangMemuatProduk = true;
    this.pesanErrorProduk = "";
    this.transaksiService.showRiwayatProduk(this.filterBulan, this.filterTahun, this.cabangTokoId).subscribe(
      (data) => {
        this.sedangMemuatProduk = false;
        if (data.result === "success") {
          this.riwayatProduk = data.data;
        } else {
          this.riwayatProduk = [];
        }
        this.kelompokkanProduk();
        this.cdr.detectChanges();
      },
      (error) => {
        this.sedangMemuatProduk = false;
        this.pesanErrorProduk = "Gagal memuat riwayat produk. Periksa koneksi internet Anda.";
        this.cdr.detectChanges();
      }
    );
  }

  kelompokkanProduk() {
    this.daftarProdukPerBulan = [];
    let lastBulan = 0;
    let lastTahun = 0;

    for (let produk of this.riwayatProduk) {
      // Kalau bulan atau tahunnya beda, buat kelompok baru
      if (lastBulan != produk.bulan || lastTahun != produk.tahun) {
        lastBulan = produk.bulan;
        lastTahun = produk.tahun;

        this.daftarProdukPerBulan.push({
          bulan: lastBulan,
          tahun: lastTahun,
          produkList: []
        });
      }

      // Masukkan produk ke kelompok paling terakhir yang baru dibuat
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
    return prev.bulan !== curr.bulan || prev.tahun !== curr.tahun;
  }

  hapusFilterBulanTahun() {
    this.filterBulan = 0;
    this.filterTahun = 0;
    this.cabangTokoId = "0";
    this.filterRiwayatProduk();
    this.ambilSemuaTransaksi();
  }
}