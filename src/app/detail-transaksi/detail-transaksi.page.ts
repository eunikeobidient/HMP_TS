import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TransaksiService, RiwayatTransaksi } from '../transaksi.service';
import { Dexieservice } from '../dexieservice';
import { ProdukService } from '../produk.service';
import { Auth } from '../auth';

@Component({
  selector: 'app-detail-transaksi',
  templateUrl: './detail-transaksi.page.html',
  styleUrls: ['./detail-transaksi.page.scss'],
  standalone: false,
})
export class DetailTransaksiPage implements OnInit {
  no_nota = "";
  toko: any = {};

  riwayatTransaksi: RiwayatTransaksi = {
    no_nota: '',
    toko_id: 0,
    tanggal: 0,
    customer: '',
    bulan: 0,
    tahun: 0,
    list_produk: [],
    harga_total: 0,
    jenis_transaksi: ''
  };

  sedangMemuat: boolean = false;
  pesanError: string = "";

  get isOffline(): boolean {
    return this.authService.cekOffline();
  }

  constructor(
    private route: ActivatedRoute,
    private transaksiService: TransaksiService,
    private dexie: Dexieservice,
    private cdr: ChangeDetectorRef,
    private produkService: ProdukService,
    private authService: Auth
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.no_nota = params['noNota'] || "";
      this.muatDetailTransaksi();
    });
  }

  muatDetailTransaksi() {
    if (this.authService.cekOffline()) {
      this.muatDariCache();
      return;
    }

    this.sedangMemuat = true;
    this.pesanError = "";

    this.transaksiService.getTransaksiByNota(this.no_nota).subscribe(
      (data) => {
        this.sedangMemuat = false;
        if (data.result === 'error') {
          this.pesanError = data.message;
        } else {
          this.riwayatTransaksi = data;
          this.dexie.simpanCache("nota_" + this.no_nota, data);
          this.muatToko(Number(this.riwayatTransaksi.toko_id));
        }
        this.cdr.markForCheck();
      },
      () => {
        this.sedangMemuat = false;
        this.muatDariCache();
      }
    );
  }

  muatToko(tokoId: number) {
    if (!tokoId) return;

    if (this.authService.cekOffline()) {
      this.muatTokoDariCache(tokoId);
      return;
    }

    this.produkService.getTokoById(tokoId).subscribe(
      (data) => {
        if (data.result !== "error" && data.length > 0) {
          this.toko = data[0];
          this.dexie.simpanCache("toko_" + tokoId, data[0]);
        }
        this.cdr.markForCheck();
      },
      () => {
        this.muatTokoDariCache(tokoId);
      }
    );
  }

  async muatTokoDariCache(tokoId: number) {
    let cacheToko = await this.dexie.ambilCache("toko_" + tokoId);
    if (!cacheToko) {
      const listToko: any[] = await this.dexie.ambilCache("toko");
      if (listToko) {
        cacheToko = listToko.find(t => Number(t.id) === tokoId) || null;
      }
    }
    if (cacheToko) {
      this.toko = cacheToko;
    }
    this.cdr.markForCheck();
  }

  async muatDariCache() {
    let cacheNota = await this.dexie.ambilCache("nota_" + this.no_nota);

    if (!cacheNota) {
      const daftarTransaksi: RiwayatTransaksi[] = await this.dexie.ambilCache("riwayat_transaksi_0");
      if (daftarTransaksi) {
        cacheNota = daftarTransaksi.find(t => t.no_nota === this.no_nota) || null;
      }
    }

    if (cacheNota) {
      this.pesanError = "";
      this.riwayatTransaksi = cacheNota;
      this.muatToko(Number(cacheNota.toko_id));
    } else {
      this.pesanError = "Gagal memuat detail transaksi dan data belum tersimpan di perangkat.";
    }
    this.cdr.markForCheck();
  }

  showBulan(bulan: number): string {
    return this.transaksiService.showBulan(bulan);
  }
}