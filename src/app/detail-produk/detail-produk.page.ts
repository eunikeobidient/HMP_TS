import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Produk_Temp, ProdukService } from '../produk.service';
import { KeranjangService } from '../keranjang.service'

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

  constructor(private route: ActivatedRoute, private router: Router, private produkService: ProdukService,
    private cdr: ChangeDetectorRef, private keranjangService: KeranjangService) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.produkId = Number(params['produkId']);
      this.cabangTokoId = Number(params['tokoId']);
      this.sedangMemuat = true;
      this.pesanError = "";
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
        (error) => {
          this.sedangMemuat = false;
          this.pesanError = "Gagal memuat detail produk. Periksa koneksi internet Anda.";
          this.cdr.markForCheck();
        }
      )
      this.produkService.getTokoById(this.cabangTokoId).subscribe(
        (data) => {
          if (data.result !== 'error') {
            this.toko = data[0];
          }
          this.cdr.markForCheck();
        },
        (error) => {
          this.pesanError = "Gagal memuat data cabang. Periksa koneksi internet Anda.";
          this.cdr.markForCheck();
        }
      )
    })
  }

  showAlertHapus() {
    this.showAlert = true;
  }

  hapusProduk() {
    this.showAlert = false;
    this.produkService.hapusProduk(this.produkId).subscribe(
      (response: any) => {
        if (response.result === 'success') {
          this.cdr.markForCheck();
          this.keranjangService.hapusItem(this.produkId);
          alert("Produk berhasil dihapus");
          this.router.navigate(['/list-produk']);
        }
        else {
          alert(response.message);
        }
      },
      (error) => {
        alert("Gagal terhubung ke server. Periksa koneksi internet Anda.");
      }
    )
  }

  onAlertDismiss() {
    this.showAlert = false;
  }

  cabangToko(nama_toko: string = "") {
    return nama_toko.trim().split(' ').pop();
  }

}