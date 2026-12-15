import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdukService } from '../produk.service';
import { Auth } from '../auth';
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
  sedangMemuat: boolean = false;
  sedangMenyimpan: boolean = false;
  pesanError: string = "";

  showPopup: boolean = false;
  popupHeader: string = '';
  popupMessage: string = '';
  isSuksesSimpan: boolean = false;
  public alertButtons = ['OK'];

  base64: any;
  imageType: string = 'URL';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produkService: ProdukService,
    private authService: Auth,
    private cdr: ChangeDetectorRef
  ) { }

  tampilkanPopup(header: string, message: string, suksesSimpan: boolean = false) {
    this.popupHeader = header;
    this.popupMessage = message;
    this.isSuksesSimpan = suksesSimpan;
    this.showPopup = true;
    this.cdr.markForCheck();
  }

  onPopupDismiss() {
    this.showPopup = false;
    if (this.isSuksesSimpan) {
      this.isSuksesSimpan = false;
      this.isSubmitted = false;
      this.router.navigate(['/list-produk']);
    }
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.produkId = Number(params['produkId']);
      this.cabangTokoId = Number(params['tokoId']);
      this.pesanError = "";

      if (this.authService.cekOffline()) {
        this.pesanError = "Edit produk memerlukan koneksi internet.";
        return;
      }

      this.sedangMemuat = true;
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
        () => {
          this.sedangMemuat = false;
          this.pesanError = "Gagal memuat data produk. Periksa koneksi internet Anda.";
          this.cdr.markForCheck();
        }
      );
      this.produkService.getTokoById(this.cabangTokoId).subscribe(
        (data) => {
          if (data.result !== 'error') {
            this.toko = data[0];
          }
          this.cdr.markForCheck();
        },
        () => {
          this.pesanError = "Gagal memuat data cabang. Periksa koneksi internet Anda.";
          this.cdr.markForCheck();
        }
      );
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
    if (this.authService.cekOffline()) {
      this.tampilkanPopup('Mode Offline', 'Simpan perubahan produk memerlukan koneksi internet.');
      return;
    }

    this.isSubmitted = true;

    if (this.isFormValid()) {
      if (this.imageType == 'Camera' && !this.base64) {
        this.tampilkanPopup('Peringatan', 'Silakan ambil foto terlebih dahulu.');
        return;
      }

      this.sedangMenyimpan = true;

      if (this.imageType == 'Camera') {
        const namaFile = this.produk.nama.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g, '_') + "_" + Date.now();
        this.produk.url = "https://ubaya.fun/hybrid/160424019/simobile/images/" + namaFile + ".png";
        this.produkService.uploadImage(namaFile, this.base64).subscribe(
          (response: any) => {
            if (response.result === 'success') {
              this.updateProdukKeDatabase();
            } else {
              this.sedangMenyimpan = false;
              this.tampilkanPopup('Gagal Unggah', 'Gagal mengunggah foto, silakan coba lagi.');
            }
          },
          () => {
            this.gagalTerhubung();
          }
        );
      } else {
        this.updateProdukKeDatabase();
      }
    }
  }

  updateProdukKeDatabase() {
    this.produkService.editProduk(
      Number(this.produk.id),
      this.produk.nama.trim(),
      this.produk.kategori,
      Number(this.produk.harga_beli),
      Number(this.produk.harga_jual),
      this.produk.url || 'https://placehold.co/600x400/png'
    ).subscribe(
      (response: any) => {
        if (response.result === 'success') {
          this.produkService.editStok(Number(this.produk.id), this.cabangTokoId, Number(this.produk.stok)).subscribe(
            (response2: any) => {
              this.sedangMenyimpan = false;
              if (response2.result === 'success') {
                this.tampilkanPopup('Simpan Produk', 'Produk berhasil diperbarui!', true);
              } else {
                this.tampilkanPopup('Gagal Menyimpan', response2.message);
              }
            },
            () => {
              this.gagalTerhubung();
            }
          );
        } else {
          this.sedangMenyimpan = false;
          this.tampilkanPopup('Gagal Menyimpan', response.message);
        }
      },
      () => {
        this.gagalTerhubung();
      }
    );
  }

  gagalTerhubung() {
    this.sedangMenyimpan = false;
    this.tampilkanPopup('Koneksi Terputus', 'Gagal terhubung ke server. Periksa koneksi internet Anda.');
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
    this.base64 = 'data:image/png;base64,' + image.base64String;
  }

  async checkAndCapture() {
    try {
      let status = await Camera.checkPermissions();

      if (status.camera !== 'granted') {
        status = await Camera.requestPermissions({ permissions: ['camera'] });
      }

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
        this.tampilkanPopup('Kamera Dibatalkan', 'Foto tidak berhasil diambil atau akses kamera dibatalkan.');
      }
    }
  }

  handleCameraDenied() {
    this.tampilkanPopup(
      'Izin Kamera Diblokir',
      'Akses kamera diblokir oleh browser. Silakan tekan ikon gembok/pengaturan di bilah alamat browser dan pilih Izinkan (Allow) untuk Kamera.'
    );
  }
}