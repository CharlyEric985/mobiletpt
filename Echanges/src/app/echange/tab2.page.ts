import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { DataService } from '../data.service';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page implements OnInit {

  constructor(private apiService: ApiService,private auth:AuthService,public router:Router,private dataService: DataService) {}
  echange:any = [];
  pages = [1, 2, 3];
  monid:any
  ngOnInit(): void {
    this.loaddata()
  }
  envoyerHistorique(item:any,statuts:any)
  {
    // Historique pour le proposant
    const historiqueProposant: any = {
      utilisateur_id: parseInt(item.proposantId, 10),
      echange_id: parseInt(item.echangeId, 10),
      date_proposition: new Date(item.dateProposition),
      date_acceptation: new Date(), // Date actuelle pour la validation
      statut: statuts, // 2 pour validé
      description_echange: item.descriptionEchange,
      latitude: parseFloat(item.latitude),
      longitude: parseFloat(item.longitude),
      adresse_complete: item.adresseComplete,
      proposateur_nom: item.proposantNom,
      proposateur_prenom: item.proposantPrenom,
      acceptant_nom: item.acceptantNom,
      acceptant_prenom: item.acceptantPrenom,
      objet_propose_nom: item.objetsProposesList.join(', '),
      categorie_propose_nom: item.categoriesProposeesLsit ? item.categoriesProposeesLsit.join(', ') : '', // Gérer les valeurs nulles ou les listes vides
      objet_accepte_nom: item.objetsAcceptesList.join(', '),
      categorie_accepte_nom: item.categoriesAccepteeslist ? item.categoriesAccepteeslist.join(', ') : '', // Gérer les valeurs nulles ou les listes vides
      path_photo: 'path' // Placeholder pour le chemin de la photo, à ajuster si nécessaire
    };

    // Historique pour l'acceptant
    const historiqueAcceptant: any = {
      utilisateur_id: parseInt(item.acceptantId, 10),
      echange_id: parseInt(item.echangeId, 10),
      date_proposition: new Date(item.dateProposition),
      date_acceptation: new Date(), // Date actuelle pour la validation
      statut: statuts, // 2 pour validé
      description_echange: item.descriptionEchange,
      latitude: parseFloat(item.latitude),
      longitude: parseFloat(item.longitude),
      adresse_complete: item.adresseComplete,
      proposateur_nom: item.proposantNom,
      proposateur_prenom: item.proposantPrenom,
      acceptant_nom: item.acceptantNom,
      acceptant_prenom: item.acceptantPrenom,
      objet_propose_nom: item.objetsProposesList.join(', '),
      categorie_propose_nom: item.categoriesProposeesLsit ? item.categoriesProposeesLsit.join(', ') : '', // Gérer les valeurs nulles ou les listes vides
      objet_accepte_nom: item.objetsAcceptesList.join(', '),
      categorie_accepte_nom: item.categoriesAccepteeslist ? item.categoriesAccepteeslist.join(', ') : '', // Gérer les valeurs nulles ou les listes vides
      path_photo: 'path' // Placeholder pour le chemin de la photo, à ajuster si nécessaire
    };
    this.apiService.ajoutHistorique(historiqueAcceptant).subscribe()
    this.apiService.ajoutHistorique(historiqueProposant).subscribe()

  }
  loaddata()
  {
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    this.monid=pay.sub
    this.apiService.getEchangeUtilisateur(pay.sub).subscribe(
      (response) => {
        this.echange=response
        // console.log(JSON.stringify(this.echange))
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        // Gérez les erreurs comme nécessaire
      }
    );
  }
  validerEchange(item:any) {
    // Code pour valider l'échange
    console.log('Valider:', item);
    this.apiService.validerEchange(item.echangeId).subscribe(
      (response) => {
        console.log(response)
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        // Gérez les erreurs comme nécessaire
      }
    )
    this.envoyerHistorique(item,2)
    this.loaddata()
  }

  negocierEchange(item:any) {
    // Code pour négocier l'échange
    console.log('Négocier:', item);
    this.apiService.negocierEchange(item.echangeId).subscribe(
      (response) => {
        console.log(response)
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        // Gérez les erreurs comme nécessaire
      }
    )
    this.router.navigateByUrl('/negocier/'+item.echangeId)
    this.envoyerHistorique(item,4)
    this.loaddata()
  }

  refuserEchange(item:any) {
    // Code pour refuser l'échange
    console.log('Refuser:', item);
    this.apiService.refuserEchange(item.echangeId).subscribe(
      (response) => {
        console.log(response)
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        // Gérez les erreurs comme nécessaire
      }
    )
    this.envoyerHistorique(item,3)
    this.loaddata()
    
  }
  annulerechange(item:any) {
    // Code pour refuser l'échange
    console.log('Refuser:', item);
    this.apiService.annulerEchange(item.echangeId).subscribe(
      (response) => {
        console.log(response)
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        // Gérez les erreurs comme nécessaire
      }
    )
    this.envoyerHistorique(item,1)
    this.loaddata()
  }

}
