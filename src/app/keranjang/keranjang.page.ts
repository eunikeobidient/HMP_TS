import { Component, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemKeranjang, KeranjangService } from '../keranjang.service';
import { ProdukService } from '../produk.service';
import { TransaksiService } from '../transaksi.service';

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
  sedangProses: boolean = false;
  public alertButtons = ['OK'];

  currentDate = new Date();

  constructor(
    private keranjang: KeranjangService,
    private produkService: ProdukService,
    private transaksiService: TransaksiService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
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

    this.sedangProses = true;

    const now = new Date();
    const tanggal = now.getDate();
    const bulan = now.getMonth() + 1;
    const tahun = now.getFullYear();

    this.transaksiService.hitungJumlahTransaksiHariIni(this.cabangTokoId).subscribe(
      (data: any) => {
        if (data.result === 'error') {
          alert(data.message);
          this.sedangProses = false;
          this.cdr.markForCheck();
          return;
        }

        const jumlahTransaksiHariIni = Number(data[0]['COUNT(no_nota)']);
        const noTransaksi = String(jumlahTransaksiHariIni + 1).padStart(4, '0');
        const cabangToko = String(this.cabangTokoId);
        const dd = String(tanggal).padStart(2, '0');
        const mm = String(bulan).padStart(2, '0');

        const nota = "TMJ" + cabangToko + dd + mm + tahun + noTransaksi;

        this.simpanTransaksi(nota, tanggal, bulan, tahun);
      },
      (error) => {
        this.gagalTerhubung();
      }
    );
  }

  simpanTransaksi(nota: string, tanggal: number, bulan: number, tahun: number) {
    this.transaksiService.tambahTransaksi(nota, this.cabangTokoId,
      tanggal, this.customerName, bulan, tahun, this.getTotalHarga(),
      this.jenisPembayaran
    ).subscribe(
      (response: any) => {
        if (response.result === 'success') {
          this.simpanDetailTransaksi(nota);
        }
        else {
          alert(response.message);
          this.sedangProses = false;
          this.cdr.markForCheck();
        }
      },
      (error) => {
        this.gagalTerhubung();
      }
    )
  }

  simpanDetailTransaksi(nota: string) {
    const jumlahItem = this.keranjang.listKeranjang.length;
    let jumlahSelesai = 0;

    for (let item of this.keranjang.listKeranjang) {
      this.produkService.kurangiStok(item.produkId, item.tokoId, item.qty).subscribe(
        (response: any) => {
          if (response.result === 'success') {
            this.transaksiService.tambahProdukTransaksi(nota, item.tokoId, item.produkId,
              item.qty, item.harga_jual * item.qty).subscribe(
                (response2: any) => {
                  if (response2.result === 'success') {
                    jumlahSelesai++;
                    if (jumlahSelesai === jumlahItem) {
                      this.selesaiTransaksi(nota);
                    }
                  }
                  else {
                    alert(response2.message);
                    this.sedangProses = false;
                    this.cdr.markForCheck();
                  }
                },
                (error) => {
                  this.gagalTerhubung();
                }
              )
          }
          else {
            alert(response.message);
            this.sedangProses = false;
            this.cdr.markForCheck();
          }
        },
        (error) => {
          this.gagalTerhubung();
        }
      )
    }
  }

  selesaiTransaksi(nota: string) {
    this.transaksiService.tambahTotalTerjual(nota).subscribe();
    this.keranjang.kosongkanKeranjang();
    this.hapusCustomerName();
    this.sedangProses = false;
    this.cdr.markForCheck();
    this.router.navigate(['/detail-transaksi', nota]);
  }

  // Jika saat pemanggilan API gagal karena tidak ada koneksi
  gagalTerhubung() {
    this.sedangProses = false;
    alert("Gagal terhubung ke server. Periksa koneksi internet Anda.");
    this.cdr.markForCheck();
  }

  hapusCustomerName() {
    this.customerName = "";
    this.jenisPembayaran = "Tunai";
  }
}