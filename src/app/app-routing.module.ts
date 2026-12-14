import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule),
  },
  {
    path: '',
    redirectTo: 'splash-screen',
    pathMatch: 'full'
  },
  {
    path: 'transaksi',
    loadChildren: () => import('./transaksi/transaksi.module').then( m => m.TransaksiPageModule),
  },
  {
    path: 'detail-transaksi/:noNota',
    loadChildren: () => import('./detail-transaksi/detail-transaksi.module').then( m => m.DetailTransaksiPageModule),
  },
  {
    path: 'profil',
    loadChildren: () => import('./profil/profil.module').then( m => m.ProfilPageModule),
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'setting',
    loadChildren: () => import('./setting/setting.module').then( m => m.SettingPageModule),
  },
  {
    path: 'about',
    loadChildren: () => import('./about/about.module').then( m => m.AboutPageModule),
  },
  {
    path: 'detail-produk/:produkId/:tokoId',
    loadChildren: () => import('./detail-produk/detail-produk.module').then( m => m.DetailProdukPageModule),
  },
  {
    path: 'list-produk',
    loadChildren: () => import('./list-produk/list-produk.module').then( m => m.ListProdukPageModule),
  },
  {
    path: 'edit-produk/:produkId/:tokoId',
    loadChildren: () => import('./edit-produk/edit-produk.module').then( m => m.EditProdukPageModule),
  },
  {
    path: 'tambah-produk',
    loadChildren: () => import('./tambah-produk/tambah-produk.module').then( m => m.TambahProdukPageModule),
  },
  {
    path: 'keranjang/:tokoId',
    loadChildren: () => import('./keranjang/keranjang.module').then( m => m.KeranjangPageModule),
  },
  {
    path: 'splash-screen',
    loadChildren: () => import('./splash-screen/splash-screen.module').then( m => m.SplashScreenPageModule)
  },
  {
    path: 'peta-cabang',
    loadChildren: () => import('./peta-cabang/peta-cabang.module').then( m => m.PetaCabangPageModule)
  },  {
    path: 'offline',
    loadChildren: () => import('./offline/offline.module').then( m => m.OfflinePageModule)
  },

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
