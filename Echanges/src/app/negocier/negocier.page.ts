import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { AuthService } from '../auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../data.service';

@Component({
  selector: 'app-negocier',
  templateUrl: './negocier.page.html',
  styleUrls: ['./negocier.page.scss'],
})
export class NegocierPage implements OnInit {

  ngOnInit(): void {
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    this.utilisateurConnecteId=parseInt(pay.sub!)
    console.log(this.messages)
    let id=null
    this.route.paramMap.subscribe(params => {
      id=params.get('id')
       // Affiche l'ID dans la console pour vérification
    });
    this.loaddata()
  }
  loaddata()
  {
    let id=null
    this.route.paramMap.subscribe(params => {
      id=params.get('id')
       // Affiche l'ID dans la console pour vérification
    });
    this.apiService.getMessagesByEchangeId(id).subscribe(
      (response:any) => {
        console.log(response)
        this.messages=response
      },
      async (error:any) => {
       
        console.error('Erreur lors de la récupération des données : ', error);
        // Gérez les erreurs comme nécessaire
      }
    );
  }
  messages:any = [];

  utilisateurConnecteId = 0; // ID de l'utilisateur connecté
  nouveauMessage = '';

  constructor(private apiService: ApiService,private route: ActivatedRoute,private auth:AuthService,public router:Router,private dataService: DataService) {}


  isUtilisateurConnecte(message: any): boolean {
    console.log(message.idUtilisateur === this.utilisateurConnecteId)
    return message.idUtilisateur === this.utilisateurConnecteId;
  }

  envoyerMessage() {
    if (this.nouveauMessage.trim() !== '') {
      const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    this.utilisateurConnecteId=parseInt(pay.sub!)
    let id=null
    this.route.paramMap.subscribe(params => {
      id=params.get('id')
       // Affiche l'ID dans la console pour vérification
    });
      const message = {
        echangeId: id, // Utilisez l'ID d'échange approprié
        contenu: this.nouveauMessage,
        idUtilisateur: this.utilisateurConnecteId,
        date: new Date().toISOString()
      };
      console.log(message)
      this.apiService.envoyerMessage(message).subscribe(
        (response:any) => {
          //  console.log(response)
          // this.messages=response
        },
        async (error:any) => {
         
          // console.error('Erreur lors de la récupération des données : ', error);
          // Gérez les erreurs comme nécessaire
        }
      );
       this.loaddata()
      this.nouveauMessage = '';
      console.log(message)
    }
  }

}
