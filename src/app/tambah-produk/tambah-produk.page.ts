import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { ProdukService } from '../produk.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-tambah-produk',
  templateUrl: './tambah-produk.page.html',
  styleUrls: ['./tambah-produk.page.scss'],
  standalone: false,
})

export class TambahProdukPage implements OnInit {

  produkBaru = {
    nama: '',
    kategori: 'Sembako',
    harga_beli: 0,
    harga_jual: 0,
    url: ''
  };

  isSubmitted = false;
  sedangMenyimpan: boolean = false;
  
  showPopup: boolean = false;
  popupHeader: string = "";
  popupMessage: string = "";
  isSuksesSimpan: boolean = false;
  public alertButtons = ['OK'];

  base64: any
  imageType: string = 'URL'

  tampilkanPopup(header: string, message: string, suksesSimpan: boolean = false){
    this.popupHeader = header;
    this.popupMessage = message;
    this.isSuksesSimpan = suksesSimpan;
    this.showPopup = true;
    this.cdr.markForCheck;
  }

  onPopupDismiss(){
    this.showPopup = false;
    if(this.isSuksesSimpan){
      this.isSuksesSimpan = false;
      this.isSubmitted = false;
      this.router.navigate(['/list-produk']);
    }
  }

  constructor(
    private produkService: ProdukService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
  }

  isInvalidNama(): boolean {
    return this.isSubmitted && (this.produkBaru.nama.trim().length < 3);
  }

  isInvalidKategori(): boolean {
    return this.isSubmitted && (!this.produkBaru.kategori || this.produkBaru.kategori.trim() === '');
  }

  isInvalidHargaBeli(): boolean {
    return this.isSubmitted && this.produkBaru.harga_beli <= 0;
  }

  isInvalidHargaJual(): boolean {
    return this.isSubmitted && this.produkBaru.harga_jual <= 0;
  }

  isFormValid(): boolean {
    return !this.isInvalidNama() &&
      !this.isInvalidKategori() &&
      !this.isInvalidHargaBeli() &&
      !this.isInvalidHargaJual()
  }

  simpanProduk() {
    this.isSubmitted = true;

    if (this.isFormValid()) {
      if (this.imageType == 'Camera' && !this.base64) {
        this.tampilkanPopup('Peringatan', 'Silakan ambil foto terlebih dahulu.');
        return;
      }

      this.sedangMenyimpan = true;

      if (this.imageType == 'Camera') {
        this.produkBaru.url = "https://ubaya.fun/hybrid/160424019/simobile/images/" + this.produkBaru.nama + ".png"
        this.produkService.uploadImage(this.produkBaru.nama, this.base64).subscribe(
          (response: any) => {
            if (response.result === 'success') {
              this.tambahProdukkeDatabase();
            }
            else {
              this.sedangMenyimpan = false;
              this.tampilkanPopup('Gagal Unggah', 'Gagal mengunggah foto, silakan coba lagi.');
              this.cdr.markForCheck();
            }
          },
          (error) => {
            this.gagalTerhubung();
          }
        )
      }
      else {
        this.tambahProdukkeDatabase();
      }
    }
  }

  tambahProdukkeDatabase() {
    this.produkService.tambahProduk(
      this.produkBaru.nama,
      this.produkBaru.kategori,
      Number(this.produkBaru.harga_beli),
      Number(this.produkBaru.harga_jual),
      this.produkBaru.url || 'https://placehold.co/600x400/png'
    ).subscribe(
      (response: any) => {
        this.sedangMenyimpan = false;
        if (response.result === 'success') {
          this.clearPages();
          this.tampilkanPopup('Simpan Produk', 'Produk berhasil ditambahkan!', true);
        }
        else {
          this.tampilkanPopup('Gagal Menyimpan', response.message);
        }
        this.cdr.markForCheck();
      },
      () => {
        this.gagalTerhubung();
      }
    );
  }

  // Jika saat pemanggilan API gagal karena tidak ada koneksi
  gagalTerhubung() {
    this.sedangMenyimpan = false;
    this.tampilkanPopup('Koneksi Terputus', 'Gagal terhubung ke server. Periksa koneksi internet Anda.');
    this.cdr.markForCheck();
  }

  clearPages() {
    this.isSubmitted = false;
    this.produkBaru = {
      nama: '',
      kategori: 'Sembako',
      harga_beli: 0,
      harga_jual: 0,
      url: ''
    };
  }

  batal(){
    this.router.navigate(['/list-produk']);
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
    } catch(error: any){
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