import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

   private apiUrlSpring = 'https://app-echange-mbds-p10-6b3cf6ad1ab0.herokuapp.com'; // Url de l'api spring

  constructor(private http: HttpClient) { }

  // methode get
  getUserWithObjectByid(id: any, size?: number, page?: number): Observable<any> {
    let params = new HttpParams();
    
    if (size !== undefined) {
      params = params.set('size', size.toString());
    }
    
    if (page !== undefined) {
      params = params.set('page', page.toString());
    }
    
    return this.http.get<any>(`${this.apiUrlSpring}/user/${id}`, { params });
  }
  getAvalaibleByuser(id: any, size?: number, page?: number, categorie?: number): Observable<any> {
    let params = new HttpParams();
    
    if (size !== undefined) {
      params = params.set('size', size.toString());
    }
    
    if (page !== undefined) {
      params = params.set('page', page.toString());
    }
    if (categorie !== undefined) {
      params = params.set('categorie', categorie.toString());
    }
    
    return this.http.get<any>(`${this.apiUrlSpring}/Objetsdispo/${id}`, { params });
  }
  getallcategorie()
  {
    return this.http.get<any>(`${this.apiUrlSpring}/Categories`);
  }
  getNotifications(id:any)
  {
    return this.http.get<any>(`${this.apiUrlSpring}/notification/${id}`);
  }
  emisnotif(notif:any) {
    return this.http.get<any>(`${this.apiUrlSpring}/update-emission/${notif}`);
  }

  getObjetsByUserId(userId: any): Observable<any> {
    return this.http.get<any>(`${this.apiUrlSpring}/Objets/utilisateur/${userId}`);
  }
  insertEchangeComplet(echangeComplet: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<any>(`${this.apiUrlSpring}/EchangeComplet`, echangeComplet, {headers});
  }
  getEchangeUtilisateur(userId: any): Observable<any> {
    return this.http.get<any>(`${this.apiUrlSpring}/EDetail/${userId}`);
  }
  getMessagesByEchangeId(echangeId: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrlSpring}/getMessageByEchangeId/${echangeId}`);
  }
  envoyerMessage(message: any): Observable<any> {
    return this.http.post(`${this.apiUrlSpring}/insertMessage`, message);
  }
  getHistoriqueByUserId(userId: any, params?: any): Observable<any> {
    return this.http.get<any>(`https://mbdsp10-8-9-15-53-pnjo.onrender.com/api/historique?utilisateur_id=${userId}`, { params });
  } 
  annulerEchange(echangeId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrlSpring}/${echangeId}/annuler`, {});
  }
  
  refuserEchange(echangeId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrlSpring}/${echangeId}/refuser`, {});
  }
  
  negocierEchange(echangeId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrlSpring}/${echangeId}/negocier`, {});
  }

  validerEchange(echangeId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrlSpring}/${echangeId}/valider`, {});
  }
  ajoutHistorique(historique: any): Observable<any> {
    return this.http.post<any>(`https://mbdsp10-8-9-15-53-pnjo.onrender.com/api/historique`, historique);
  }

  // Exemple de méthode POST pour envoyer des données à l'API
  // sendData(data: any): Observable<any> {
  //   return this.http.post<any>(`${this.apiUrl}/endpoint`, data);
  // }
}
