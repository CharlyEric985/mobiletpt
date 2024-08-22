import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    await this.storage.create();
  }

  // Méthode pour stocker une donnée
  async setItem(key: string, value: any) {
    await this.storage.set(key, value);
  }

  // Méthode pour récupérer une donnée
  async getItem(key: string) {
    return await this.storage.get(key);
  }

  // Méthode pour supprimer une donnée
  async removeItem(key: string) {
    await this.storage.remove(key);
  }

  // Méthode pour effacer tout le stockage
  async clear() {
    await this.storage.clear();
  }
}
