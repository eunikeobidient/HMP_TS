import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemKeranjang, KeranjangService } from '../keranjang.service';
import { ProdukService } from '../produk.service';
import { DetailTransaksi, RiwayatTransaksi, TransaksiService } from '../transaksi.service';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})

export class KeranjangPage {
  cabangTokoId: number = 0;
  keranjangItem: ItemKeranjang[] = [];
  jenisPembayaran: string = 'Tunai';
  customerName = "";
  keranjangKosong: boolean = false;
  namaKosong: boolean = false;
  public alertButtons = ['OK'];

  currentDate = new Date();

  constructor(
    private keranjang: KeranjangService,
    private produkService: ProdukService,
    private transaksiService: TransaksiService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.route.params.subscribe(
      params => { this.cabangTokoId = Number(params['tokoId']); }
    )
    this.keranjangItem = this.keranjang.listKeranjang;
  }

  tambahQty(produkId: number) {
    this.keranjang.tambahQty(produkId);
  }

  kurangQty(produkId: number) {
    this.keranjang.kurangQty(produkId);
  }

  hapusItem(produkId: number) {
    this.keranjang.hapusItem(produkId);
  }

  getTotalHarga(): number {
    return this.keranjang.hitungTotalHarga();
  }

  hitungTotalProduk(): number {
    return this.keranjang.hitungTotalQuantity();
  }

  konfirmasiTransaksi() {
    this.customerName = this.customerName.trim();

    if (this.customerName == "") {
      this.namaKosong = true;
      return;
    }

    if (this.keranjang.listKeranjang.length === 0) {
      this.keranjangKosong = true;
      return;
    }

    const detailTransaksi: DetailTransaksi[] = []
    for (let item of this.keranjang.listKeranjang) {
      this.produkService.kurangiStok(item.produkId, item.qty, item.tokoId).subscribe(
        (response: any) => {
          if (response.result === 'success') {
            alert("Success");
            let newDetailTransaksi = {
              nama_produk: item.nama,
              quantity: item.qty,
              subtotal: item.harga_jual * item.qty
            };
            detailTransaksi.push(newDetailTransaksi);
          }
          else {
            alert(response.message);
          }
        }
      )
    }

    const now = new Date();
    const tanggal = now.getDate();
    const bulan = now.getMonth() + 1;
    const tahun = now.getFullYear();

    let jumlahTransaksiHariIni = Number(this.transaksiService.hitungJumlahTransaksiHariIni(this.cabangTokoId).subscribe(
      (response: any) => {
        if (response.result === 'success') {
          const noTransaksi = String(jumlahTransaksiHariIni + 1).padStart(3, '0');
          const cabangToko = String(this.cabangTokoId);
          const dd = String(tanggal).padStart(2, '0');
          const mm = String(bulan).padStart(2, '0');

          const nota = "TMJ" + cabangToko + dd + mm + tahun + noTransaksi;

          this.transaksiService.tambahTotalTerjual(noTransaksi).subscribe(
            (response: any) => {
              if (response.result === 'success') {
                this.transaksiService.tambahTransaksi(nota, this.cabangTokoId,
                  tanggal, this.customerName, bulan, tahun, this.getTotalHarga(),
                  this.jenisPembayaran
                ).subscribe(
                  (response: any) => {
                    if (response.result === 'success') {
                      this.keranjang.kosongkanKeranjang();
                      this.hapusCustomerName();
                      this.router.navigate(['/detail-transaksi', 0]);
                    }
                    else{
                      alert(response.message);
                    }
                  }
                )
              }
              else {
                alert(response.message);
              }
            }
          );
        }
        else {
          alert(response.message);
        }
      }
    ));

  }

  hapusCustomerName() {
    this.customerName = "";
    this.jenisPembayaran = "Tunai";
  }
}
