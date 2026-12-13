import { Injectable } from '@angular/core';
import Dexie from 'dexie';

// Satu baris cache = satu "kunci" (misalnya "produk_1" atau "toko") beserta datanya
export interface DataCache {
    id?: number;
    kunci: string;
    data: any;
}

@Injectable({
    providedIn: 'root'
})
export class Dexieservice extends Dexie {
    myCache: Dexie.Table<DataCache, number>;

    constructor() {
        super('SimobileDB');
        this.version(1).stores({
            myCache: '++id, kunci',
        });
        this.myCache = this.table('myCache');
    }

    // Simpan data. Kalau kunci sdh ada, datanya diperbarui. Kalau blm, ditambahkan
    async simpanCache(kunci: string, data: any): Promise<void> {
        const cacheLama = await this.myCache.where('kunci').equals(kunci).first();
        if (cacheLama && cacheLama.id) {
            await this.myCache.update(cacheLama.id, { data: data });
        } else {
            await this.myCache.add({ kunci, data });
        }
    }

    // Ambil data yg tersimpan. Hasilnya null kalau blm pernah disiman.
    async ambilCache(kunci: string): Promise<any> {
        const cache = await this.myCache.where('kunci').equals(kunci).first();
        if (cache) {
            return cache.data;
        }
        return null;
    }
}
