import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Http } from '@capacitor-community/http';
import { LocalNotifications,ScheduleOptions } from '@capacitor/local-notifications';
import { ApiService } from './api.service';
import { DataService } from './data.service';
import { AuthService } from './auth.service';
import { interval, switchMap } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent implements OnInit {
  constructor( private router: Router,private apiService: ApiService,private auth:AuthService) {}
  mydata:any;
  ngOnInit(): void {
    
  }
}
export const imageurl = 'https://app-echange-mbds-p10-6b3cf6ad1ab0.herokuapp.com'; // Url de l'api spring
