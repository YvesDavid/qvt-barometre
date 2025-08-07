import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly KEY = 'qvt_jwt';
  setToken(token: string): void {
    localStorage.setItem(this.KEY, token);
  }
  getToken(): string | null {
    return localStorage.getItem(this.KEY);
  }
  clear(): void {
    localStorage.removeItem(this.KEY);
  }
  isLogged(): boolean {
    return !!this.getToken();
  }
}
