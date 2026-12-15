import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemKeranjang, KeranjangService } from '../keranjang.service';
import { ProdukService } from '../produk.service';
import { TransaksiService } from '../transaksi.service';
import { Auth } from '../auth';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})
export class KeranjangPage implements OnInit {
  cabangTokoId: number = 0;
  keranjangItem: ItemKeranjang[] = [];
  jenisPembayaran: string = 'Tunai';
  customerName = "";
  keranjangKosong: boolean = false;
  sedangProses: boolean = false;

  showPopup: boolean = false;
  popupHeader: string = '';
  popupSubHeader: string = '';
  popupMessage: string = '';
  public alertButtons = ['OK'];

  constructor(
    private keranjang: KeranjangService,
    private produkService: ProdukService,
    private transaksiService: TransaksiService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authService: Auth
  ) { }

  tampilkanPopup(header: string, message: string, subHeader: string = '') {
    this.popupHeader = header;
    this.popupSubHeader = subHeader;
    this.popupMessage = message;
    this.showPopup = true;
    this.cdr.markForCheck();
  }

  ngOnInit() {
    this.route.params.subscribe(
      params => {
        this.cabangTokoId = Number(params['tokoId']);
        if (!this.cabangTokoId && this.keranjang.listKeranjang.length > 0) {
          this.cabangTokoId = this.keranjang.getTokoId();
        }
      }
    );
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
    if (this.authService.cekOffline()) {
      this.tampilkanPopup('Mode Offline', 'Konfirmasi transaksi memerlukan koneksi internet.');
      return;
    }

    this.customerName = this.customerName.trim();

    if (this.customerName == "") {
      this.tampilkanPopup('KESALAHAN', 'Mohon lengkapi nama customer sebelum melanjutkan.', 'Nama Masih Kosong!');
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
          this.sedangProses = false;
          this.tampilkanPopup('Transaksi Gagal', data.message);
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
      () => {
        this.gagalTerhubung();
      }
    );
  }

  simpanTransaksi(nota: string, tanggal: number, bulan: number, tahun: number) {
    this.transaksiService.tambahTransaksi(
      nota, this.cabangTokoId,
      tanggal, this.customerName, bulan, tahun, this.getTotalHarga(),
      this.jenisPembayaran
    ).subscribe(
      (response: any) => {
        if (response.result === 'success') {
          this.simpanDetailTransaksi(nota);
        } else {
          this.sedangProses = false;
          this.tampilkanPopup('Transaksi Gagal', response.message);
        }
      },
      () => {
        this.gagalTerhubung();
      }
    );
  }

  simpanDetailTransaksi(nota: string) {
    const jumlahItem = this.keranjang.listKeranjang.length;
    let jumlahSelesai = 0;

    for (let item of this.keranjang.listKeranjang) {
      this.produkService.kurangiStok(item.produkId, item.tokoId, item.qty).subscribe(
        (response: any) => {
          if (response.result === 'success') {
            this.transaksiService.tambahProdukTransaksi(
              nota, item.tokoId, item.produkId,
              item.qty, item.harga_jual * item.qty
            ).subscribe(
              (response2: any) => {
                if (response2.result === 'success') {
                  jumlahSelesai++;
                  if (jumlahSelesai === jumlahItem) {
                    this.selesaiTransaksi(nota);
                  }
                } else {
                  this.sedangProses = false;
                  this.tampilkanPopup('Transaksi Gagal', response2.message);
                }
              },
              () => {
                this.gagalTerhubung();
              }
            );
          } else {
            this.sedangProses = false;
            this.tampilkanPopup('Transaksi Gagal', response.message);
          }
        },
        () => {
          this.gagalTerhubung();
        }
      );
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

  gagalTerhubung() {
    this.sedangProses = false;
    this.tampilkanPopup('Koneksi Terputus', 'Gagal terhubung ke server. Periksa koneksi internet Anda.');
  }

  hapusCustomerName() {
    this.customerName = "";
    this.jenisPembayaran = "Tunai";
  }
}