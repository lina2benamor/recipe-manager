import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';
import { map, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/users';
  private currentUserSig = signal<User | null>(null);

  constructor(private http: HttpClient) {
    const savedUser = localStorage.getItem('recipe-user');
    if (savedUser) {
      this.currentUserSig.set(JSON.parse(savedUser));
    }
  }

  get currentUser() {
    return this.currentUserSig.asReadonly();
  }

  login(username: string, password?: string): Observable<boolean> {
    return this.http.get<User[]>(`${this.apiUrl}?username=${username}`).pipe(
      map(users => {
        const user = users.find(u => u.password === password);
        if (user) {
          this.currentUserSig.set(user);
          localStorage.setItem('recipe-user', JSON.stringify(user));
          return true;
        }
        return false; // Invalid credentials
      })
    );
  }

  register(user: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      tap(createdUser => {
        this.currentUserSig.set(createdUser);
        localStorage.setItem('recipe-user', JSON.stringify(createdUser));
      })
    );
  }

  logout() {
    this.currentUserSig.set(null);
    localStorage.removeItem('recipe-user');
    window.location.reload(); // Simple way to reset state/guards
  }

  isAdmin(): boolean {
    return this.currentUserSig()?.role === 'admin';
  }
}
