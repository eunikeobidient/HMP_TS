import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Produk_Temp, ProdukService } from '../produk.service';

@Component({
  selector: 'app-detail-produk',
  templateUrl: './detail-produk.page.html',
  styleUrls: ['./detail-produk.page.scss'],
  standalone: false,
})
export class DetailProdukPage implements OnInit {
  produkId = -1;
  cabangTokoId = 0;
  produk: any = null;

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

  constructor(private route: ActivatedRoute, private router: Router, private produkService: ProdukService) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.produkId = Number(params['produkId']);
      this.cabangTokoId = Number(params['tokoId']);
    })
      
    this.produkService.getProdukById(this.produkId, this.cabangTokoId).subscribe(
      (data) => { this.produk = data; }
    )
  }

  showAlertHapus() {
    this.showAlert = true;
  }

  hapusProduk() {
    this.showAlert = false;
    this.produkService.hapusProduk(this.produkId).subscribe(
      (response:any) => {
        if(response.result === 'success'){
          alert("Success");
          this.router.navigate(['/list-produk']);
        }
        else{
          alert(response.message);
        }
      }
    )
  }

  onAlertDismiss(){
    this.showAlert = false;
  }

}
