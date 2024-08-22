import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { DataService } from '../data.service';
import { AuthService } from '../auth.service';
import { interval, switchMap } from 'rxjs';
import { LocalNotifications, ScheduleOptions } from '@capacitor/local-notifications';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage implements OnInit {

  constructor(private apiService: ApiService,private router: Router,private dataService: DataService,private auth:AuthService) {}
  async ngOnInit(){
    const permission = await LocalNotifications.requestPermissions();
    const token = localStorage.getItem('authToken');
    const pay=this.auth.decodetoken(token);
    this.apiService.getAvalaibleByuser(pay.sub,undefined,undefined,0).subscribe(
      async (response) => {
        await this.dataService.setItem('tab1', response)
        // console.log(response)
      }
    );
    this.apiService.getUserWithObjectByid(pay.sub).subscribe(
      async (response) => {
        await this.dataService.setItem('profil', response)
        // console.log(response)
      }
    );
    this.apiService.getallcategorie().subscribe(
      async (response) => {
        await this.dataService.setItem('tab1-categorie', response); // Stocker les objets de l'utilisateur

      }
    );
    
    await LocalNotifications.createChannel({
      id: 'CurrencyAlerts',
      name: 'Currency Alerts',
      importance: 5,
      description: 'Notifications pour les alertes de devises',
      visibility: 1,
      vibration: true,
    });
    interval(10000).pipe(
      switchMap(() => this.apiService.getNotifications(pay.sub))
    ).subscribe(
      (response: any) => {
         console.log(response);
        response.map((element:any) => this.NouvelleNotification(element));

      },
      async (error) => {
        console.error('Erreur lors de la récupération des données : ', error);
        // Gérez les erreurs comme nécessaire
      }
    );
    const data = await this.dataService.getItem('tab1');
    console.log('Stored data:', data);
  }
  NouvelleNotification(notifications: any) {
    console.log('Notification received:', notifications); // Pour vérifier les données
  
    let options: ScheduleOptions = {
      notifications: [{
        id: notifications.notificationId,
        title: "Fanakalo",
        body: notifications.message,
        channelId: 'CurrencyAlerts'
      }]
    };
  
    console.log('Notification options:', options); // Pour voir les options programmées
  
    LocalNotifications.schedule(options).then(() => {
      console.log('Notification scheduled successfully');
    }).catch(err => {
      console.error('Error scheduling notification:', err);
    });
    this.apiService.emisnotif(notifications.notificationId).subscribe(
      (response: any) => {
        console.log(response)

     },
     (error) => {
       console.error('Erreur lors de la récupération des données : ', error);
       // Gérez les erreurs comme nécessaire
     }
    );
    LocalNotifications.addListener(
      'localNotificationActionPerformed',
      async () => {
        this.router.navigateByUrl(`/tabs/tab2`);
      }
    );
  }
  

}
