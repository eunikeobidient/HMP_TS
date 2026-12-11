import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TransaksiService } from '../transaksi.service';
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
  riwayatTransaksi: any = {};
  
  ngOnInit() {
    this.route.params.subscribe(params => { this.no_nota = params['noNota'] || ""; })
    this.transaksiService.getTransaksiByNota(this.no_nota).subscribe(
      (data)=>{ 
        this.riwayatTransaksi = data; 
        this.cdr.markForCheck();
      }
    )
  }

  showBulan(bulan: number): string {
    return this.transaksiService.showBulan(bulan);
  }
}

