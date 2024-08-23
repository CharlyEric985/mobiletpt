import { Component } from '@angular/core';
import { InfiniteScrollCustomEvent } from '@ionic/angular';
import { ApiService } from '../api.service';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { DataService } from '../data.service';
import QRCodeStyling from 'qr-code-styling';
import { imageurl } from '../app.component';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {

  userProfile: any; // Variable pour stocker les données de profil utilisateur
  objects: any[] = []; // Variable pour stocker les objets de l'utilisateur
  page:any=1;
  TotalPage:any;
  getimage(path:any)
  {
    return imageurl+'/images/'+path
  }
  constructor(private apiService: ApiService,private auth:AuthService,public router:Router,private dataService: DataService) {
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    this.qrCode = new QRCodeStyling({
      width: 300,
      height: 300,
      data: 'https://angulartpt.onrender.com/user-profil/'+pay.sub,
      dotsOptions: {
        color: '#6030ff',
        type: 'rounded',
      },
      backgroundOptions: {
        color: '#ffffff',
      },
      imageOptions: {
        crossOrigin: 'anonymous',
        margin: 20,
      },
    });

    // Générer le QR code sous forme de data URL
    this.qrCode.getRawData('png').then((blob) => {
      const reader = new FileReader();
      reader.onload = () => {
        this.qrCodeImage = reader.result as string;
      };
      reader.readAsDataURL(blob!);
    });
  }
  isModalOpen = false;
  qrCode!: QRCodeStyling;
  qrCodeImage!: string;
  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }
  ionViewWillEnter() {
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    // Appel à l'API pour récupérer les données de l'utilisateur avec ses objets
    this.apiService.getUserWithObjectByid(pay.sub,undefined,this.page).subscribe(
      (response) => {
        this.userProfile = response.content[0]; // Stocker le profil utilisateur
        this.objects = response.content[0].fanakalo; // Stocker les objets de l'utilisateur
        this.page=response.pageNumber
        this.TotalPage=response.totalPages
      },
      async (error) => {
        const alldata = await this.dataService.getItem('profil');
        this.userProfile = alldata.content[0]; // Stocker le profil utilisateur
        this.objects = alldata.content[0].fanakalo; // Stocker les objets de l'utilisateur
        this.page=alldata.pageNumber
        this.TotalPage=alldata.totalPages
        console.error('Erreur lors de la récupération des données : ', error);
        // Gérez les erreurs comme nécessaire
      }
    );
  }
  deco(){
   localStorage.removeItem('authToken');
   this.router.navigateByUrl("/")
  }

  onIonInfinite(ev: any) {
    if(this.TotalPage!=this.page)
    {
      this.page=this.page+1
      this.apiService.getUserWithObjectByid("1",undefined,this.page).subscribe(
        (response) => {
          this.userProfile = response.content[0]; // Stocker le profil utilisateur
          this.objects = [...this.objects, ...response.content[0].fanakalo]; // Stocker les objets de l'utilisateur
          this.page=response.pageNumber
          this.TotalPage=response.totalPages
        },
        (error) => {
          console.error('Erreur lors de la récupération des données : ', error);
          // Gérez les erreurs comme nécessaire
        });
    }
    // Exemple de pagination/infinite scroll
    setTimeout(() => {
      (ev as InfiniteScrollCustomEvent).target.complete();
    }, 2000);
  }
}
