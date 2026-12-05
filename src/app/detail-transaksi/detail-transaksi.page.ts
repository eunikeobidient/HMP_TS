import { Component, OnInit } from '@angular/core';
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

  index = 0;
  constructor(private route: ActivatedRoute, private transaksiService: TransaksiService, private produkService: ProdukService) { }
  riwayatTransaksi: any[] = [];
  listProduk: any[] = [];
  cabangTokoId:number = 1;
  
  ngOnInit() {
    this.route.params.subscribe(params => { this.index = Number(params['id']) || 0; })
    this.transaksiService.riwayatTransaksi(this.cabangTokoId).subscribe(
      (data)=>{ this.riwayatTransaksi = data; }
    )
    this.produkService.produkList(this.cabangTokoId).subscribe(
      (data)=>{ this.listProduk=data; }
    )
  }

  showBulan(bulan: number): string {
    return this.transaksiService.showBulan(bulan);
  }

  findGambarProduk(produk: string): string {
    let url = "";
    for (let i = 0; i < this.listProduk.length; i++) {
      if(this.listProduk[i].nama == produk){
        url = this.listProduk[i].url;
      }
    }
    return url;
  }
}

