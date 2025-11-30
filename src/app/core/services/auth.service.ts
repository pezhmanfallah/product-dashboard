import {Injectable, signal} from '@angular/core';

@Injectable({providedIn: 'root'})
export class AuthService {

  private readonly VALID_USERNAME = 'admin';
  private readonly VALID_PASSWORD = '1234';

  token = signal<string | null>(null);

  login(username: string, password: string): boolean {
    if (username === this.VALID_USERNAME && password === this.VALID_PASSWORD) {
      const fakeToken = 'FAKE_JWT_TOKEN';
      this.token.set(fakeToken);
      localStorage.setItem('token', fakeToken);
      return true;
    }
    return false;
  }

  isAuthenticated(): boolean {
    return this.token() != null || !!localStorage.getItem('token');
  }
}
