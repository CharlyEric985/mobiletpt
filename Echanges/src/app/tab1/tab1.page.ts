import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { InfiniteScrollCustomEvent } from '@ionic/angular';
import { DataService } from '../data.service';
import { imageurl } from '../app.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page {

  getimage(path:any)
  {
    return imageurl+'/images/'+path
  }
  constructor(private apiService: ApiService,private auth:AuthService,public router:Router,private dataService: DataService) {}
  categories:any = [
  ];
  objects:any=[];
  page:any=1;
  categorie:any=0;
  TotalPage:any=0;
  public results = [...this.objects];
  handleInput(event:any) {
    const query = event.target.value.toLowerCase();
    this.results = this.objects.filter((d: any) => 
      d.nom_objet.toLowerCase().indexOf(query.toLowerCase()) > -1
    );    
    this.objects=this.results
    if(event.target.value=='')
    {
      this.loaddata()
    }
    console.log(this.results)
  }
  loaddata(){
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    // Appel à l'API pour récupérer les données de l'utilisateur avec ses objets
    this.apiService.getAvalaibleByuser(pay.sub,undefined,this.page,this.categorie).subscribe(
      async (response) => {
        this.objects = response.content; // Stocker les objets de l'utilisateur
        this.page=response.pageNumber
        this.TotalPage=response.totalPages
        await this.dataService.setItem('tab1', response)
        console.log("objet", JSON.stringify(response.content))
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        const alldata = await this.dataService.getItem('tab1');
        this.objects = alldata.content; // Stocker les objets de l'utilisateur
        this.page=alldata.pageNumber
        this.TotalPage=alldata.totalPages
        // Gérez les erreurs comme nécessaire
      }
    );
    this.apiService.getallcategorie().subscribe(
      (response) => {
        this.categories = response; // Stocker les objets de l'utilisateur
        console.log(JSON.stringify(this.categories))
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        const alldata = await this.dataService.getItem('tab1-categorie');
        this.categories = alldata;
        // Gérez les erreurs comme nécessaire
      }
    );
  }
  redirectToProposition(id:any) {
    this.router.navigateByUrl('/proposition/'+id)
  }
  ionViewWillEnter() {
    this.loaddata()
  }
  oncategorieclick(id:any)
  {
    this.categorie=id
    this.loaddata()
  }
  onIonInfinite(ev: any) {
    if(this.TotalPage!=this.page)
    {
      const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
      this.page=this.page+1
      this.apiService.getAvalaibleByuser(pay.sub,undefined,this.page,this.categorie).subscribe(
        (response) => {
          this.objects = [...this.objects, ...response.content]; // Stocker les objets de l'utilisateur
          this.page=response.pageNumber
          this.TotalPage=response.totalPages
          console.log(response)
        },
        (error) => {
          console.error('Erreur lors de la récupération des données : ', error);
          // Gérez les erreurs comme nécessaire
        }
      );
    }
    // Exemple de pagination/infinite scroll
    setTimeout(() => {
      (ev as InfiniteScrollCustomEvent).target.complete();
    }, 2000);
  }
}
