import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { jwtDecode } from "jwt-decode";

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://app-echange-mbds-p10-6b3cf6ad1ab0.herokuapp.com/login'; // Remplacez par votre URL d'API

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<string> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const body = { "email":email, "mot_de_passe":password };

    return this.http.post<any>(this.apiUrl, body, { headers })
      .pipe(
        map(Response => Response.token) // Remplacez 'token' par le nom de la propriété contenant le token dans la réponse
      );
  }
  decodetoken(token:any)
  {
    return jwtDecode(token);
  }
  
}
