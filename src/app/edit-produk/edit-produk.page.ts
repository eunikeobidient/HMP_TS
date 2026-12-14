import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { ProdukService } from '../produk.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-edit-produk',
  templateUrl: './edit-produk.page.html',
  styleUrls: ['./edit-produk.page.scss'],
  standalone: false,
})
export class EditProdukPage implements OnInit {
  cabangTokoId: number = 0;
  produkId = -1;
  produk: any = {};
  toko: any = {};

  isSubmitted = false;
  showAlert = false;
  public alertButtons = ['OK'];

  sedangMemuat: boolean = false;
  sedangMenyimpan: boolean = false;
  pesanError: string = "";

  base64: any
  imageType: string = 'URL'

  constructor(private route: ActivatedRoute, private router: Router, private produkService: ProdukService, private cdr: ChangeDetectorRef) { }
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
          this.pesanError = "Gagal memuat data produk. Periksa koneksi internet Anda.";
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
    });
  }

  isInvalidNama(): boolean {
    return this.isSubmitted && (!this.produk.nama || this.produk.nama.trim().length < 3);
  }

  isInvalidKategori(): boolean {
    return this.isSubmitted && (!this.produk.kategori || this.produk.kategori.trim() === '');
  }

  isInvalidHargaBeli(): boolean {
    return this.isSubmitted && (this.produk.harga_beli === null || this.produk.harga_beli === '' || Number(this.produk.harga_beli) <= 0);
  }

  isInvalidHargaJual(): boolean {
    return this.isSubmitted && (this.produk.harga_jual === null || this.produk.harga_jual === '' || Number(this.produk.harga_jual) <= 0);
  }

  isInvalidStock(): boolean {
    return this.isSubmitted && (this.produk.stok === null || this.produk.stok === '' || Number(this.produk.stok) < 0);
  }

  isFormValid(): boolean {
    return !this.isInvalidNama() &&
      !this.isInvalidKategori() &&
      !this.isInvalidHargaBeli() &&
      !this.isInvalidHargaJual() &&
      !this.isInvalidStock();
  }

  simpanProduk() {
    this.isSubmitted = true;

    if (this.isFormValid()) {
      if (this.imageType == 'Camera' && !this.base64) {
        alert('Silakan ambil foto terlebih dahulu.');
        return;
      }

      this.sedangMenyimpan = true;

      if (this.imageType == 'Camera') {
        const namaFile = this.produk.nama.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g, '_') + "_" + Date.now();
        this.produk.url = "https://ubaya.fun/hybrid/160424019/simobile/images/" + namaFile + ".png";
        this.produkService.uploadImage(namaFile, this.base64).subscribe(
          (response: any) => {
            if (response.result === 'success') {
              alert("photo uploaded");
              this.updateProdukKeDatabase();
            }
            else {
              alert('Gagal mengunggah foto, silakan coba lagi.');
              this.sedangMenyimpan = false;
              this.cdr.markForCheck();
            }
          },
          (error) => {
            this.gagalTerhubung();
          }
        )
      }
      else {
        this.updateProdukKeDatabase();
      }
    }
  }

  updateProdukKeDatabase() {
    this.produkService.editProduk(
      this.produk.id,
      this.produk.nama,
      this.produk.kategori,
      this.produk.harga_beli,
      this.produk.harga_jual,
      this.produk.url || 'https://placehold.co/600x400/png'
    ).subscribe(
      (response: any) => {
        if (response.result === 'success') {
          this.produkService.editStok(Number(this.produk.id), this.cabangTokoId, Number(this.produk.stok)).subscribe(
            (response2: any) => {
              this.sedangMenyimpan = false;
              if (response2.result === 'success') {
                this.showAlert = true;
              }
              else {
                alert(response2.message);
              }
              this.cdr.markForCheck();
            },
            (error) => {
              this.gagalTerhubung();
            }
          )
        }
        else {
          this.sedangMenyimpan = false;
          alert(response.message);
          this.cdr.markForCheck();
        }
      },
      (error) => {
        this.gagalTerhubung();
      }
    )
  }

  // Jika saat pemanggilan API gagal karena tidak ada koneksi
  gagalTerhubung() {
    this.sedangMenyimpan = false;
    alert("Gagal terhubung ke server. Periksa koneksi internet Anda.");
    this.cdr.markForCheck();
  }

  onAlertDismiss() {
    this.showAlert = false;
    this.isSubmitted = false;
    this.router.navigate(['/list-produk']);
  }

  cabangToko(nama_toko: string = "") {
    return nama_toko.trim().split(' ').pop();
  }

  async captureImage() {
    const image = await Camera.getPhoto({
      quality: 50,
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
    });
    const base64Image = 'data:image/png;base64,' + image.base64String;
    this.base64 = base64Image;
  }

  async checkAndCapture() {
    try {
      const status = await Camera.checkPermissions();
      if (status.camera === 'denied') {
        this.handleCameraDenied();
        return;
      }
      await this.captureImage();
      this.cdr.markForCheck();
    } catch (error: any) {
      const msg = (error?.message || '').toLowerCase();
      if (msg.includes('denied') || msg.includes('permission') || msg.includes('notallowed')) {
        this.handleCameraDenied();
      } else {
        alert('Foto tidak berhasil diambil. Pastikan izin kamera sudah diberikan.');
      }
    }
  }

  handleCameraDenied() {
    alert('Akses kamera diblokir. Harap aktifkan izin kamera melalui pengaturan di browser Anda.');
  }

}