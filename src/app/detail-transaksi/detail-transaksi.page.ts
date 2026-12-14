import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TransaksiService, RiwayatTransaksi } from '../transaksi.service';
import { Dexieservice } from '../dexieservice';

@Component({
  selector: 'app-detail-transaksi',
  templateUrl: './detail-transaksi.page.html',
  styleUrls: ['./detail-transaksi.page.scss'],
  standalone: false,
})
export class DetailTransaksiPage implements OnInit {

  no_nota = "";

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
  sedangOffline: boolean = false;
  pesanError: string = "";

  constructor(
    private route: ActivatedRoute,
    private transaksiService: TransaksiService,
    private dexie: Dexieservice,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.no_nota = params['noNota'] || "";
      this.muatDetailTransaksi();
    });
  }

  muatDetailTransaksi() {
    this.sedangMemuat = true;
    this.sedangOffline = false;
    this.pesanError = "";

    this.transaksiService.getTransaksiByNota(this.no_nota).subscribe(
      (data) => {
        this.sedangMemuat = false;
        if (data.result === 'error') {
          this.pesanError = data.message;
        } else {
          this.riwayatTransaksi = data;
          this.dexie.simpanCache("nota_" + this.no_nota, data);
        }
        this.cdr.markForCheck();
      },
      (error) => {
        this.sedangMemuat = false;
        this.muatDariCache();
      }
    );
  }

  async muatDariCache() {
    let cacheNota = await this.dexie.ambilCache("nota_" + this.no_nota);

    // Jika nota belum pernah dibuka satuan, cari dari cache riwayat transaksi
    if (!cacheNota) {
      const daftarTransaksi: RiwayatTransaksi[] = await this.dexie.ambilCache("riwayat_transaksi_0");
      if (daftarTransaksi) {
        cacheNota = daftarTransaksi.find(t => t.no_nota === this.no_nota) || null;
      }
    }

    if (cacheNota) {
      this.riwayatTransaksi = cacheNota;
      this.sedangOffline = true;
    } else {
      this.pesanError = "Gagal memuat detail transaksi dan data belum tersimpan di perangkat.";
    }
    this.cdr.markForCheck();
  }

  showBulan(bulan: number): string {
    return this.transaksiService.showBulan(bulan);
  }
}