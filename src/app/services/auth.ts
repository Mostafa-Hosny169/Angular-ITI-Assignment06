import { HttpClient } from '@angular/common/http';
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private apiUrl = 'https://fakestoreapi.com/auth/login';

  private token: string | null = null;
  private loggedIn = false;

  private platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient) {
    if (isPlatformBrowser(this.platformId)) {
      const savedToken = localStorage.getItem('auth_token');
      if (savedToken) {
        this.token = savedToken;
        this.loggedIn = true;
      }
    }
  }

  login(username: string, password: string) {
    return this.http.post<{ token: string }>(this.apiUrl, { username, password }).pipe(
      tap((res) => {
        this.token = res.token;
        this.loggedIn = true;

        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('auth_token', res.token);
        }
      })
    );
  }

  logout() {
    this.token = null;
    this.loggedIn = false;

    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('auth_token');
    }
  }

  isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('auth_token');
    }
    return this.loggedIn; // fallback for SSR
  }
}
