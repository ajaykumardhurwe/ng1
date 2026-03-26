import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { FirebaseService } from '../services/firebase.service';
import { LoginComponent } from './login.component';
import { ProfileComponent } from './profile.component';

@Component({
  selector: 'app-more',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    LoginComponent,
    ProfileComponent
  ],
  template: `
    <div class="more-container">
      @if (isAuthenticated()) {
        <div class="auth-header">
          <h2>Welcome back!</h2>
          <button mat-raised-button (click)="logout()">
            <mat-icon>logout</mat-icon>
            Logout
          </button>
        </div>
        <app-profile></app-profile>
      } @else {
        <app-login></app-login>
      }
    </div>
  `,
  styles: [`
    .more-container {
      padding: 20px;
    }

    .auth-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding: 0 20px;
    }

    .auth-header h2 {
      margin: 0;
      color: var(--text-color);
    }

    @media (max-width: 600px) {
      .auth-header {
        flex-direction: column;
        gap: 16px;
        align-items: flex-start;
      }
    }
  `]
})
export class MoreComponent {
  isAuthenticated = computed(() => {
    const user = this.firebaseService.getCurrentUser();
    return !!user;
  });

  constructor(private firebaseService: FirebaseService) {}

  async logout(): Promise<void> {
    await this.firebaseService.signOut();
  }
}
