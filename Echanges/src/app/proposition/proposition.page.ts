import { Component, OnInit, ViewChild } from '@angular/core';
import { IonModal } from '@ionic/angular';
import { OverlayEventDetail } from '@ionic/core/components';
import * as L from 'leaflet';
import { ApiService } from '../api.service';
import { AuthService } from '../auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../data.service';
import { imageurl } from '../app.component';

@Component({
  selector: 'app-proposition',
  templateUrl: './proposition.page.html',
  styleUrls: ['./proposition.page.scss'],
})
export class PropositionPage implements OnInit {

  constructor(private apiService: ApiService,private auth:AuthService,private route: ActivatedRoute,public router:Router,private dataService: DataService) { }
  map!: L.Map;
  userLocationMarker!: L.Marker;
  description:any;
  adresse:any;
  longitude:any;
  latitude:any;
  @ViewChild(IonModal) modal: any;
  getimage(path:any)
  {
    return imageurl+'/images/'+path
  }
  sesobj: any[] = [
    {
      title: 'Heirloom tomato',
      img: 'https://th.bing.com/th/id/R.fa9e6484058c4f7df7e988203a095dc2?rik=87K5UTgFWXQRVA&pid=ImgRaw&r=0',
      description: 'A delicious heirloom tomato.'
    },
    // Ajoutez plus d'objets ici
  ];

  mesobj: any[] = [
    {
      title: 'Vintage Camera',
      img: 'https://example.com/vintage-camera.jpg',
      description: 'A classic vintage camera.'
    },
    // Ajoutez plus d'objets ici
  ];
  name:any;
  message:any;
  sesobjselectionner: any[] = [];
  mesobjselectionner: any[] = [];
  initData()
  {
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    this.apiService.getObjetsByUserId(pay.sub).subscribe(data => {
      console.log(data)
      this.mesobj = data;
    });
    this.route.paramMap.subscribe(params => {
      this.apiService.getObjetsByUserId(params.get('id')).subscribe(data => {
        this.sesobj = data;
      });
       // Affiche l'ID dans la console pour vérification
    });
   
  }
  ngOnInit() {
    this.initMap();
    this.initData()
  }
  initMap() {
    this.map = L.map('map').setView([20, 0], 2); // Vue du monde entier

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.map);

    this.getUserLocation();
    this.map.on('click', (event: L.LeafletMouseEvent) => {
      const { lat, lng } = event.latlng;
      this.longitude=lng;
      this.latitude=lat;
      // Met à jour ton input avec les coordonnées lat et lng
      console.log('Selected location:', lat, lng);
    });
  }

  getUserLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          this.map.setView([latitude, longitude], 12); // Zoom sur la position actuelle

          // Ajouter un marqueur pour la localisation de l'utilisateur
          if (this.userLocationMarker) {
            this.map.removeLayer(this.userLocationMarker);
          }
          this.userLocationMarker = L.marker([latitude, longitude])
            .addTo(this.map)
            .bindPopup('Vous êtes ici')
            .openPopup();
        },
        (error) => {
          console.error('Erreur de géolocalisation:', error);
          alert('Impossible de récupérer la localisation.');
        }
      );
    } else {
      alert('La géolocalisation n\'est pas supportée par ce navigateur.');
    }
  }

  addToSelection(list: any[], item: any) {
    if (list.includes(item)) {
      console.log("L'objet existe dans le tableau.");
    } else {
      console.log("L'objet n'existe pas dans le tableau.");
      list.push(item);
    }
    
  }
  cancel() {
    this.modal.dismiss(null, 'cancel');
  }

  confirm() {
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    let id=null;
    this.route.paramMap.subscribe(params => {
      id=params.get('id')
       // Affiche l'ID dans la console pour vérification
    });
    const now = new Date();
    const idsesobj = this.sesobj.map(obj => parseInt(obj["objet_id"]));
    const idmesobj = this.mesobj.map(obj => parseInt(obj["objet_id"]));
    // console.log(idmesobj)
    const response={
      "utilisateur_proposant_id": parseInt(pay.sub!),
    "utilisateur_acceptant_id": parseInt(id!),
    "statut": 0,
    "date_proposition": now.toISOString(),
    "date_acceptation": undefined,
    "description_echange": this.description,
    "latitude": this.latitude,
    "longitude": this.longitude,
    "adresse_complete": this.adresse,
    "objetsProposant": idmesobj,
    "objetsAcceptant":idsesobj
    }
    const hasUndefined = Object.entries(response)
    .filter(([key, _]) => key !== 'date_acceptation')
    .some(([_, value]) => value === undefined);

    if (hasUndefined) {
      console.log("L'une des valeurs (sauf date_acceptation) est undefined.");
    } else {
      this.modal.dismiss(response, 'confirm');
    }
    
  }

  onWillDismiss(event: Event) {
    const ev = event as CustomEvent<OverlayEventDetail<string>>;
    if (ev.detail.role === 'confirm') {
      console.log(ev.detail.data)
      const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
      this.apiService.insertEchangeComplet(ev.detail.data).subscribe({
        next: (resp) => {
          console.log(resp);
          this.router.navigate(['/tabs/tab1']); // Traiter la réponse ici
        },
        error: (error) => {
          console.error(error); // Gérer les erreurs ici
        }
      });
      
    }
  }

}
