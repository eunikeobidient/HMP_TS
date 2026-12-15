import { Component, OnInit, DoCheck, ChangeDetectorRef } from '@angular/core';
import { ProdukService, Produk_Temp } from '../produk.service';
import { KeranjangService } from '../keranjang.service';
import { AnimationController } from '@ionic/angular';
import { Dexieservice } from '../dexieservice';
import { Auth } from '../auth';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-list-produk',
  templateUrl: './list-produk.page.html',
  styleUrls: ['./list-produk.page.scss'],
  standalone: false,
})
export class ListProdukPage implements OnInit, DoCheck {
  kataKunciPencarian: string = "";
  kategoriAktif: string = 'Semua';
  listProduk: any[] = [];
  produkTampil: any[] = [];
  listToko: any[] = [];
  cabangTokoId: number = 1;
  sedangMemuat: boolean = false;
  pesanError: string = "";
  perluSinkronisasi: boolean = false;
  timerSubscription: Subscription | undefined;

  showPopup: boolean = false;
  popupHeader: string = '';
  popupMessage: string = '';
  public alertButtons = ['OK'];

  totalKeranjangSebelumnya: number = 0;

  get isOffline(): boolean {
    return this.authService.cekOffline();
  }

  constructor(
    private produkService: ProdukService,
    private keranjangService: KeranjangService,
    private dexie: Dexieservice,
    private authService: Auth,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    if (this.keranjangService.hitungTotalJenisItem() > 0) {
      this.cabangTokoId = this.keranjangService.getTokoId();
    }
  }

  ngDoCheck() {
    const totalSekarang = this.hitungTotalKeranjang();
    if (totalSekarang !== this.totalKeranjangSebelumnya) {
      this.totalKeranjangSebelumnya = totalSekarang;
      this.animasiTuing();
    }
  }

  tampilkanPopup(header: string, message: string) {
    this.popupHeader = header;
    this.popupMessage = message;
    this.showPopup = true;
    this.cdr.markForCheck();
  }

  animasiTuing() {
    const badgeElement = document.querySelector('#badgeKeranjang') as HTMLElement;
    if (!badgeElement) return;
    const tuingAnim = this.animationCtrl.create()
      .addElement(badgeElement)
      .duration(400)
      .keyframes([
        { offset: 0, transform: 'scale(1)' },
        { offset: 0.4, transform: 'scale(1.6)' },
        { offset: 0.7, transform: 'scale(0.85)' },
        { offset: 1, transform: 'scale(1)' }
      ]);
    tuingAnim.play();
  }

  ionViewWillEnter() {
    this.muatProduk();
    this.muatToko();

    this.timerSubscription = interval(5000).subscribe(() => {
      if (this.perluSinkronisasi && !this.authService.cekOffline()) {
        this.muatProduk();
        this.muatToko();
      }
    });
  }

  ionViewWillLeave() {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  muatToko() {
    if (this.authService.cekOffline()) {
      this.muatTokoDariCache();
      return;
    }

    this.produkService.tokoList().subscribe(
      (data) => {
        if (data.result === 'error') {
          this.listToko = [];
        } else {
          this.listToko = data.map((t: any) => ({ ...t, id: Number(t.id) }));
          this.dexie.simpanCache("toko", this.listToko);
        }
        this.cdr.markForCheck();
      },
      () => {
        this.muatTokoDariCache();
      }
    );
  }

  async muatTokoDariCache() {
    const data = await this.dexie.ambilCache("toko");
    if (data) {
      this.listToko = data;
    } else {
      this.pesanError = "Gagal memuat daftar cabang. Periksa koneksi internet Anda.";
    }
    this.cdr.markForCheck();
  }

  cabangToko(nama_toko: string) {
    return nama_toko.trim().split(' ').pop();
  }

  gantiCabang() {
    this.cabangTokoId = Number(this.cabangTokoId);
    if (this.keranjangService.hitungTotalJenisItem() > 0 && this.keranjangService.getTokoId() !== this.cabangTokoId) {
      this.keranjangService.kosongkanKeranjang();
      this.tampilkanPopup('Cabang Diganti', 'Keranjang dikosongkan karena berisi produk dari cabang lain.');
    }
    this.muatProduk();
  }

  terapkanFilter() {
    const keyword = this.kataKunciPencarian.trim();
    this.filterProduk(keyword, this.kategoriAktif);
  }

  muatProduk() {
    if (this.authService.cekOffline()) {
      this.muatProdukDariCache();
      return;
    }

    const idCabang = Number(this.cabangTokoId);
    this.sedangMemuat = true;
    this.pesanError = "";
    this.produkService.produkList(idCabang).subscribe(
      (data) => {
        this.sedangMemuat = false;
        this.perluSinkronisasi = false;
        if (data.result === 'error') {
          this.listProduk = [];
        } else {
          this.listProduk = data.map((p: any) => ({
            ...p,
            id: Number(p.id),
            toko_id: Number(p.toko_id),
            stok: Number(p.stok),
            harga_beli: Number(p.harga_beli),
            harga_jual: Number(p.harga_jual),
            terjual: Number(p.terjual)
          }));
          this.dexie.simpanCache("produk_" + idCabang, this.listProduk);
        }
        this.terapkanFilter();
        this.cdr.markForCheck();
      },
      () => {
        this.sedangMemuat = false;
        this.muatProdukDariCache();
      }
    );
  }

  async muatProdukDariCache() {
    const idCabang = Number(this.cabangTokoId);
    const data = await this.dexie.ambilCache("produk_" + idCabang);
    if (data) {
      this.pesanError = "";
      this.listProduk = data;
      this.perluSinkronisasi = true;
      this.terapkanFilter();
    } else {
      this.listProduk = [];
      this.produkTampil = [];
      this.pesanError = "Gagal memuat produk dan belum ada data tersimpan. Periksa koneksi internet Anda.";
    }
    this.cdr.markForCheck();
  }

  filterProduk(nama: string = "", kategori: string = "Semua") {
    if (nama === "") {
      if (kategori === "Semua") {
        this.produkTampil = this.listProduk;
      } else {
        this.produkTampil = this.listProduk.filter(produk => produk.kategori === kategori);
      }
    } else {
      const lowerNama = nama.toLowerCase();
      if (kategori === "Semua") {
        this.produkTampil = this.listProduk.filter(produk => produk.nama.toLowerCase().includes(lowerNama));
      } else {
        this.produkTampil = this.listProduk.filter(produk =>
          produk.nama.toLowerCase().includes(lowerNama) && produk.kategori === kategori
        );
      }
    }
  }

  tambahItem(produk: Produk_Temp) {
    this.keranjangService.tambahItem(produk);
  }

  tambahQty(produkId: number) {
    this.keranjangService.tambahQty(produkId);
  }

  kurangQty(produkId: number) {
    this.keranjangService.kurangQty(produkId);
  }

  getQty(produkId: number): number {
    return this.keranjangService.getQty(produkId);
  }

  hitungTotalKeranjang(): number {
    return this.keranjangService.hitungTotalJenisItem();
  }
}