import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TransaksiService, RiwayatTransaksi } from '../transaksi.service';
import { ProdukService } from '../produk.service';

@Component({
  selector: 'app-detail-transaksi',
  templateUrl: './detail-transaksi.page.html',
  styleUrls: ['./detail-transaksi.page.scss'],
  standalone: false,
})
export class DetailTransaksiPage {

  no_nota = "";
  constructor(private route: ActivatedRoute, private transaksiService: TransaksiService,
    private produkService: ProdukService, private cdr: ChangeDetectorRef) { }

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

  ngOnInit() {
    this.route.params.subscribe(params => { this.no_nota = params['noNota'] || ""; })
    this.sedangMemuat = true;
    this.pesanError = "";
    this.transaksiService.getTransaksiByNota(this.no_nota).subscribe(
      (data) => {
        this.sedangMemuat = false;
        if (data.result === 'error') {
          this.pesanError = data.message;
        } else {
          this.riwayatTransaksi = data;
        }
        this.cdr.markForCheck();
      },
      (error) => {
        this.sedangMemuat = false;
        this.pesanError = "Gagal memuat detail transaksi. Periksa koneksi internet Anda.";
        this.cdr.markForCheck();
      }
    )
  }

  showBulan(bulan: number): string {
    return this.transaksiService.showBulan(bulan);
  }
}