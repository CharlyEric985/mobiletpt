import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  email : any;
  mdp : any; 
  isAlertOpen = false;
  alertButtons = ['OK'];
  ngOnInit(): void {
    
  }
  setOpen(isOpen: boolean) {
    this.isAlertOpen = isOpen;
  }
  constructor(public http:HttpClient, public router:Router,public auth:AuthService) { }
  login() {
    this.auth.login(this.email, this.mdp).subscribe(
      token => {
        // Enregistrez le token quelque part (localStorage, service, etc.)
        localStorage.setItem('authToken', token);
        // Redirigez l'utilisateur après connexion réussie
        this.router.navigate(['/tabs/tab1']);
      },
      error => {
        console.error('Erreur de connexion:', error);
       this.setOpen(true);
        // Gérer l'erreur de connexion
      }
    );
  }

  

}
