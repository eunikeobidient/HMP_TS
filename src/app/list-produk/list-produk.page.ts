import { Component, OnInit, DoCheck, ChangeDetectorRef } from '@angular/core';
import { ProdukService, Produk_Temp } from '../produk.service';
import { KeranjangService } from '../keranjang.service';
import { AnimationController } from '@ionic/angular';
import { Dexieservice } from '../dexieservice';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-list-produk',
  templateUrl: './list-produk.page.html',
  styleUrls: ['./list-produk.page.scss'],
  standalone: false,
})

export class ListProdukPage implements DoCheck {
  kataKunciPencarian: string = "";
  kategoriAktif: string = 'Semua';
  listProduk: any[] = [];
  produkTampil: any[] = [];
  listToko: any[] = [];
  cabangTokoId: number = 1;
  sedangMemuat: boolean = false;
  pesanError: string = "";
  sedangOffline: boolean = false;
  timerSubscription: Subscription | undefined;

  showPopup: boolean = false;
  popupHeader: string = '';
  popupMessage: string = '';
  public alertButtons = ['OK'];

  constructor(private produkService: ProdukService, private keranjangService: KeranjangService,
    private dexie: Dexieservice, private animationCtrl: AnimationController, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    // Jika keranjang tersimpan (Local Storage) berisi produk, buka cabang asal keranjang tersebut
    if (this.keranjangService.hitungTotalJenisItem() > 0) {
      this.cabangTokoId = this.keranjangService.getTokoId();
    }
  }

  totalKeranjangSebelumnya: number = 0;

  ngDoCheck() {
    const totalSekarang = this.hitungTotalKeranjang();
    if (totalSekarang !== this.totalKeranjangSebelumnya) {
      this.totalKeranjangSebelumnya = totalSekarang;
      this.animasiTuing()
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

    // Sinkronisasi otomatis: selama mode offline, coba muat ulang dari server setiap 5 detik.
    // Begitu berhasil, data terbaru tampil dan mode offline berakhir.
    this.timerSubscription = interval(5000).subscribe(() => {
      if (this.sedangOffline) {
        this.muatProduk();
        this.muatToko();
      }
    });
  }

  // Timer dihentikan saat meninggalkan halaman
  ionViewWillLeave() {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  muatToko() {
    this.produkService.tokoList().subscribe(
      (data) => {
        if (data.result === 'error') {
          this.listToko = [];
        } else {
          this.listToko = data;
          this.dexie.simpanCache("toko", data);
        }
        this.cdr.markForCheck();
      },
      (error) => {
        this.muatTokoDariCache();
      }
    )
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

  // Dipanggil saat cabang diganti. 1 keranjang cm boleh berisi produk dari 1 cabang tsb
gantiCabang() {
    if (this.keranjangService.hitungTotalJenisItem() > 0 && this.keranjangService.getTokoId() != Number(this.cabangTokoId)) {
      this.keranjangService.kosongkanKeranjang();
      this.tampilkanPopup('Cabang Diganti', 'Keranjang dikosongkan karena berisi produk dari cabang lain.');
    }
    this.muatProduk();
  }

  muatProduk() {
    this.sedangMemuat = true;
    this.pesanError = "";
    this.produkService.produkList(this.cabangTokoId).subscribe(
      (data) => {
        this.sedangMemuat = false;
        this.sedangOffline = false;
        if (data.result === 'error') {
          this.listProduk = [];
        } else {
          this.listProduk = data;
          // Simpan ke IndexedDB sebagai cadangan untuk mode offline
          this.dexie.simpanCache("produk_" + this.cabangTokoId, data);
        }
        const keyword = this.kataKunciPencarian.trim();
        this.filterProduk(keyword, this.kategoriAktif);
        this.cdr.markForCheck();
      },
      (error) => {
        this.sedangMemuat = false;
        this.muatProdukDariCache();
      }
    )
  }

  // Dipakai saat server tidak bisa dihubungi: tampilkan daftar produk terakhir yang tersimpan
  async muatProdukDariCache() {
    const data = await this.dexie.ambilCache("produk_" + this.cabangTokoId);
    if (data) {
      this.listProduk = data;
      this.sedangOffline = true;
      const keyword = this.kataKunciPencarian.trim();
      this.filterProduk(keyword, this.kategoriAktif);
    } else {
      this.pesanError = "Gagal memuat produk dan belum ada data tersimpan. Periksa koneksi internet Anda.";
    }
    this.cdr.markForCheck();
  }

  filterProduk(nama: string = "", kategori: string = "Semua") {
    if (nama === "") {
      if (kategori === "Semua") {
        this.produkTampil = this.listProduk;
      } else {
        let temporaryArray = [];
        for (let produk of this.listProduk) {
          if (produk.kategori === kategori) {
            temporaryArray.push(produk);
          }
        }
        this.produkTampil = temporaryArray;
      }
    } else {
      let temporaryArray = [];
      if (kategori === "Semua") {
        for (let produk of this.listProduk) {
          if (produk.nama.toLowerCase().includes(nama.toLowerCase())) {
            temporaryArray.push(produk);
          }
        }
      } else {
        for (let produk of this.listProduk) {
          if (produk.nama.toLowerCase().includes(nama.toLowerCase()) && produk.kategori === kategori) {
            temporaryArray.push(produk);
          }
        }
      }
      this.produkTampil = temporaryArray;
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