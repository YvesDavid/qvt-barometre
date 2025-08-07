import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  email = '';
  password = '';
  constructor(private http: HttpClient, private auth: AuthService) {}
  submit() {
    this.http.post<{token:string}>('/api/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: res => {
        this.auth.setToken(res.token);
        // redirigez vers votre dashboard
      },
      error: err => {
        alert('Échec de connexion : ' + err.error.message);
      }
    });
  }
}
