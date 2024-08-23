import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-historiques',
  templateUrl: './historiques.page.html',
  styleUrls: ['./historiques.page.scss'],
})
export class HistoriquesPage implements OnInit {
  nom:any
  prenom:any
  datep:any
  datea:any
  recherche(){
    console.log(this.nom)
    console.log(this.prenom)
    console.log(this.datep)
    console.log(this.datea)
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    const params= { 
      date_acceptation: this.datea,
      date_proposition:this.datep,
      proposateur_nom:this.nom,
      proposateur_prenom:this.prenom
    }
    this.apiService.getHistoriqueByUserId(pay.sub,params).subscribe(
      (response: any) => {
        console.log(response);
        this.historicalItems = response.data.docs;
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        // Handle the error as necessary
      }
    );
  }

  ngOnInit() {
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    // const params= { statut: 1 }
    this.apiService.getHistoriqueByUserId(pay.sub).subscribe(
      (response: any) => {
        console.log(response);
        this.historicalItems = response.data.docs;
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        // Handle the error as necessary
      }
    );
  }
  historicalItems:any;
  pages = [1, 2, 3];

  constructor(private apiService: ApiService,private auth:AuthService) {}

  prevPage() {
    // Handle previous page logic here
  }

  nextPage() {
    // Handle next page logic here
  }

  goToPage(page: number) {
    // Handle go to specific page logic here
  }

}
