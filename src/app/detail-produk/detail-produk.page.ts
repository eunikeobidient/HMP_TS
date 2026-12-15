import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdukService } from '../produk.service';
import { KeranjangService } from '../keranjang.service';
import { Dexieservice } from '../dexieservice';
import { Auth } from '../auth';

@Component({
  selector: 'app-detail-produk',
  templateUrl: './detail-produk.page.html',
  styleUrls: ['./detail-produk.page.scss'],
  standalone: false,
})
export class DetailProdukPage implements OnInit {
  produkId = -1;
  cabangTokoId = 0;
  produk: any = {};
  toko: any = {};
  sedangMemuat: boolean = false;
  pesanError: string = "";

  showAlert = false;
  public alertButtons = [
    {
      text: 'TIDAK',
      role: 'cancel',
    },
    {
      text: 'YA',
      handler: () => {
        this.hapusProduk();
      }
    }
  ];

  showPopup: boolean = false;
  popupHeader: string = '';
  popupMessage: string = '';
  isSuksesHapus: boolean = false;
  public popupButtons = ['OK'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produkService: ProdukService,
    private cdr: ChangeDetectorRef,
    private keranjangService: KeranjangService,
    private dexie: Dexieservice,
    private authService: Auth
  ) { }

  tampilkanPopup(header: string, message: string, suksesHapus: boolean = false) {
    this.popupHeader = header;
    this.popupMessage = message;
    this.isSuksesHapus = suksesHapus;
    this.showPopup = true;
    this.cdr.markForCheck();
  }

  onPopupDismiss() {
    this.showPopup = false;
    if (this.isSuksesHapus) {
      this.isSuksesHapus = false;
      this.router.navigate(['/list-produk']);
    }
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.produkId = Number(params['produkId']);
      this.cabangTokoId = Number(params['tokoId']);
      this.pesanError = "";

      if (this.authService.cekOffline()) {
        this.muatDariCache();
        return;
      }

      this.sedangMemuat = true;
      this.produkService.getProdukById(this.produkId, this.cabangTokoId).subscribe(
        (data) => {
          this.sedangMemuat = false;
          if (data.result === 'error') {
            this.pesanError = data.message;
          } else {
            this.produk = data[0];
          }
          this.cdr.markForCheck();
        },
        () => {
          this.sedangMemuat = false;
          this.muatDariCache();
        }
      );

      this.produkService.getTokoById(this.cabangTokoId).subscribe(
        (data) => {
          if (data.result !== 'error') {
            this.toko = data[0];
          }
          this.cdr.markForCheck();
        },
        () => { }
      );
    });
  }

  async muatDariCache() {
    const cacheProduk: any[] = await this.dexie.ambilCache("produk_" + this.cabangTokoId);
    const cacheToko: any[] = await this.dexie.ambilCache("toko");

    if (cacheProduk) {
      const ditemukan = cacheProduk.find(p => Number(p.id) === this.produkId);
      if (ditemukan) {
        this.produk = ditemukan;
      }
    }
    if (cacheToko) {
      const tokoDitemukan = cacheToko.find(t => Number(t.id) === this.cabangTokoId);
      if (tokoDitemukan) {
        this.toko = tokoDitemukan;
      }
    }
    if (!this.produk || !this.produk.id) {
      this.pesanError = "Gagal memuat detail produk dan data belum tersimpan di perangkat.";
    }
    this.cdr.markForCheck();
  }

  showAlertHapus() {
    if (this.authService.cekOffline()) {
      this.tampilkanPopup('Mode Offline', 'Hapus produk memerlukan koneksi internet.');
      return;
    }
    this.showAlert = true;
  }

  hapusProduk() {
    this.showAlert = false;
    if (this.authService.cekOffline()) {
      this.tampilkanPopup('Mode Offline', 'Hapus produk memerlukan koneksi internet.');
      return;
    }

    this.produkService.hapusProduk(this.produkId).subscribe(
      (response: any) => {
        if (response.result === 'success') {
          this.keranjangService.hapusItem(this.produkId);
          this.tampilkanPopup('Berhasil', 'Produk berhasil dihapus.', true);
        } else {
          this.tampilkanPopup('Gagal Menghapus', response.message);
        }
      },
      () => {
        this.tampilkanPopup('Koneksi Terputus', 'Gagal terhubung ke server. Periksa koneksi internet Anda.');
      }
    );
  }

  onAlertDismiss() {
    this.showAlert = false;
  }
}