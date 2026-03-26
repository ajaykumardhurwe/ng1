import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FirebaseService } from '../services/firebase.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>{{ isSignUp() ? 'Sign Up' : 'Login' }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form (submit)="onSubmit($event)">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" [(ngModel)]="email" name="email" required>
              <mat-icon matPrefix>email</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput [type]="hidePassword() ? 'password' : 'text'"
                     [(ngModel)]="password" name="password" required>
              <mat-icon matPrefix>lock</mat-icon>
              <button mat-icon-button matSuffix type="button"
                      (click)="hidePassword.set(!hidePassword())">
                <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
            </mat-form-field>

            @if (errorMessage()) {
              <div class="error-message">{{ errorMessage() }}</div>
            }

            <button mat-raised-button color="primary" type="submit"
                    class="full-width submit-btn" [disabled]="loading()">
              @if (loading()) {
                <mat-spinner diameter="20"></mat-spinner>
              } @else {
                {{ isSignUp() ? 'Sign Up' : 'Login' }}
              }
            </button>
          </form>

          <div class="toggle-mode">
            <button mat-button type="button" (click)="isSignUp.set(!isSignUp())">
              {{ isSignUp() ? 'Already have an account? Login' : "Don't have an account? Sign Up" }}
            </button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 200px);
      padding: 20px;
    }

    .login-card {
      width: 100%;
      max-width: 400px;
      background: var(--card-bg);
      color: var(--text-color);
    }

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    .submit-btn {
      height: 48px;
      font-size: 16px;
      margin-top: 8px;
    }

    .toggle-mode {
      margin-top: 16px;
      text-align: center;
    }

    .error-message {
      color: #f44336;
      font-size: 14px;
      margin-bottom: 16px;
      padding: 8px;
      background: rgba(244, 67, 54, 0.1);
      border-radius: 4px;
    }

    mat-spinner {
      display: inline-block;
      margin: 0 auto;
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  isSignUp = signal(false);
  loading = signal(false);
  errorMessage = signal('');
  hidePassword = signal(true);

  constructor(private firebaseService: FirebaseService) {}

  async onSubmit(event: Event): Promise<void> {
    event.preventDefault();

    if (!this.email || !this.password) {
      this.errorMessage.set('Please fill in all fields');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    try {
      if (this.isSignUp()) {
        const user = await this.firebaseService.signUp(this.email, this.password);
        await this.firebaseService.createUserProfile(user.uid, {
          email: this.email,
          name: '',
          username: '',
          instagramId: '',
          address: '',
          mobileNumber: '',
          profession: '',
          photoURL: ''
        } as any);
      } else {
        await this.firebaseService.signIn(this.email, this.password);
      }
    } catch (error: any) {
      this.errorMessage.set(error.message || 'An error occurred');
    } finally {
      this.loading.set(false);
    }
  }
}
