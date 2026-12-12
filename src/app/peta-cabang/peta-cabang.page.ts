import { Component, ChangeDetectorRef } from '@angular/core';
import * as L from 'leaflet';
import { ProdukService } from '../produk.service';

@Component({
  selector: 'app-peta-cabang',
  templateUrl: './peta-cabang.page.html',
  styleUrls: ['./peta-cabang.page.scss'],
  standalone: false,
})
export class PetaCabangPage {
  map: any;
  listToko: any[] = [];
  listMarker: any[] = [];
  pesanError: string = "";

  constructor(private produkService: ProdukService, private cdr: ChangeDetectorRef) { }

  ionViewDidEnter() {
    if (this.map) {
      this.map.invalidateSize();
    } else {
      this.muatToko();
    }
  }

  muatToko() {
    this.pesanError = "";
    this.produkService.tokoList().subscribe(
      (data) => {
        if (data.result === 'error') {
          this.pesanError = data.message;
        } else {
          this.listToko = data;
          this.initializeMap();
        }
        this.cdr.markForCheck();
      },
      (error) => {
        this.pesanError = "Gagal memuat data cabang.";
        this.cdr.markForCheck();
      }
    )
  }

  initializeMap() {
    let totalLat = 0;
    let totalLon = 0;
    for (let toko of this.listToko) {
      totalLat += toko.latitude;
      totalLon += toko.longitude;
    }
    const pusatLat = totalLat / this.listToko.length;
    const pusatLon = totalLon / this.listToko.length;

    this.map = L.map('map').setView([pusatLat, pusatLon], 10);

    const tileOSM = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      { maxZoom: 19, attribution: '&copy; OpenStreetMap' }
    );
    tileOSM.addTo(this.map);

    const markerIcon = L.icon({
      iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34]
    });

    for (let toko of this.listToko) {
      const marker = L.marker([toko.latitude, toko.longitude], { icon: markerIcon });
      marker.bindPopup(
        "<b>" + toko.nama + "</b><br>" +
        toko.alamat + "<br>" +
        "Jam operasional: " + toko.jam_buka + " - " + toko.jam_tutup
      );
      marker.addTo(this.map);
      this.listMarker.push(marker);
    }
  }

  lihatCabang(index: number) {
    const toko = this.listToko[index];
    this.map.flyTo([toko.latitude, toko.longitude], 15);
    this.listMarker[index].openPopup();
  }
}