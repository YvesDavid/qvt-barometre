import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth-service';

@Injectable()
// [NP] Cet intercepteur permet d'ajouter automatiquement le token JWT à toutes les requêtes HTTP
export class AuthInterceptor implements HttpInterceptor {
    constructor(private auth: AuthService) {}
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // [NP] On récupère le token (stocké dans le localStorage après connexion)
    const token = this.auth.getToken();
    if (token) {
      // [NP] Si le token existe, on ajoute le header Authorization à la requête
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }

    // [NP] On renvoie la requête modifiée (ou non) pour qu'elle continue son chemin
    return next.handle(req);
  }
}
