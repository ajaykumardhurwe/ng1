import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FirebaseService, UserProfile } from '../services/firebase.service';

@Component({
  selector: 'app-delete-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogModule],
  template: `
    <h2 mat-dialog-title>Confirm Account Deletion</h2>
    <mat-dialog-content>
      <p>Are you sure you want to delete your account? This action cannot be undone.</p>
      <p><strong>All your data will be permanently deleted.</strong></p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="warn" [mat-dialog-close]="true">Delete Account</button>
    </mat-dialog-actions>
  `
})
export class DeleteConfirmDialogComponent {}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  template: `
    <div class="profile-container">
      <mat-card class="profile-card">
        <mat-card-header>
          <mat-card-title>Profile Management</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          @if (loading()) {
            <div class="loading-container">
              <mat-spinner></mat-spinner>
            </div>
          } @else {
            <form (submit)="onSave($event)">
              <div class="photo-section">
                <div class="photo-container">
                  @if (profile().photoURL) {
                    <img [src]="profile().photoURL" alt="Profile Photo" class="profile-photo">
                  } @else {
                    <div class="photo-placeholder">
                      <mat-icon>person</mat-icon>
                    </div>
                  }
                </div>
                <input type="file" #fileInput (change)="onFileSelected($event)"
                       accept="image/*" style="display: none">
                <button mat-raised-button type="button" (click)="fileInput.click()"
                        [disabled]="uploading()">
                  @if (uploading()) {
                    <mat-spinner diameter="20"></mat-spinner>
                  } @else {
                    <ng-container>
                      <mat-icon>upload</mat-icon>
                      Upload Photo
                    </ng-container>
                  }
                </button>
              </div>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Name</mat-label>
                <input matInput [(ngModel)]="profile().name" name="name">
                <mat-icon matPrefix>person</mat-icon>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Username</mat-label>
                <input matInput [(ngModel)]="profile().username" name="username">
                <mat-icon matPrefix>alternate_email</mat-icon>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Instagram ID</mat-label>
                <input matInput [(ngModel)]="profile().instagramId" name="instagramId">
                <mat-icon matPrefix>photo_camera</mat-icon>
                @if (profile().instagramId) {
                  <button mat-icon-button matSuffix type="button"
                          (click)="openInstagram()">
                    <mat-icon>open_in_new</mat-icon>
                  </button>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Mobile Number</mat-label>
                <input matInput [(ngModel)]="profile().mobileNumber" name="mobile">
                <mat-icon matPrefix>phone</mat-icon>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Address</mat-label>
                <textarea matInput [(ngModel)]="profile().address" name="address"
                          rows="3"></textarea>
                <mat-icon matPrefix>location_on</mat-icon>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Profession</mat-label>
                <input matInput [(ngModel)]="profile().profession" name="profession">
                <mat-icon matPrefix>work</mat-icon>
              </mat-form-field>

              <div class="email-field">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Email</mat-label>
                  <input matInput [value]="profile().email" disabled>
                  <mat-icon matPrefix>email</mat-icon>
                </mat-form-field>
              </div>

              <div class="action-buttons">
                <button mat-raised-button color="primary" type="submit"
                        [disabled]="saving()">
                  @if (saving()) {
                    <mat-spinner diameter="20"></mat-spinner>
                  } @else {
                    Save Changes
                  }
                </button>

                <button mat-raised-button color="warn" type="button"
                        (click)="confirmDelete()">
                  Delete Account
                </button>
              </div>
            </form>
          }
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .profile-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .profile-card {
      background: var(--card-bg);
      color: var(--text-color);
    }

    .loading-container {
      display: flex;
      justify-content: center;
      padding: 40px;
    }

    .photo-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 24px;
      gap: 16px;
    }

    .photo-container {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      overflow: hidden;
      border: 3px solid var(--border-color);
    }

    .profile-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .photo-placeholder {
      width: 100%;
      height: 100%;
      background: var(--border-color);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .photo-placeholder mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
    }

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    .email-field {
      opacity: 0.6;
    }

    .action-buttons {
      display: flex;
      gap: 16px;
      margin-top: 24px;
      flex-wrap: wrap;
    }

    .action-buttons button {
      flex: 1;
      min-width: 150px;
      height: 48px;
    }

    @media (max-width: 600px) {
      .action-buttons {
        flex-direction: column;
      }

      .action-buttons button {
        width: 100%;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  profile = signal<UserProfile>({
    uid: '',
    email: '',
    name: '',
    username: '',
    instagramId: '',
    address: '',
    mobileNumber: '',
    profession: '',
    photoURL: ''
  });
  loading = signal(true);
  saving = signal(false);
  uploading = signal(false);

  constructor(
    private firebaseService: FirebaseService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  async ngOnInit(): Promise<void> {
    await this.loadProfile();
  }

  async loadProfile(): Promise<void> {
    this.loading.set(true);
    try {
      const user = this.firebaseService.getCurrentUser();
      if (user) {
        const userProfile = await this.firebaseService.getUserProfile(user.uid);
        if (userProfile) {
          this.profile.set(userProfile);
        }
      }
    } catch (error) {
      this.snackBar.open('Error loading profile', 'Close', { duration: 3000 });
    } finally {
      this.loading.set(false);
    }
  }

  async onFileSelected(event: any): Promise<void> {
    const file = event.target.files[0];
    if (!file) return;

    this.uploading.set(true);
    try {
      const user = this.firebaseService.getCurrentUser();
      if (user) {
        const photoURL = await this.firebaseService.uploadProfilePhoto(user.uid, file);
        this.profile.update(p => ({ ...p, photoURL }));
        await this.firebaseService.updateUserProfile(user.uid, { photoURL });
        this.snackBar.open('Photo uploaded successfully', 'Close', { duration: 3000 });
      }
    } catch (error) {
      this.snackBar.open('Error uploading photo', 'Close', { duration: 3000 });
    } finally {
      this.uploading.set(false);
    }
  }

  async onSave(event: Event): Promise<void> {
    event.preventDefault();
    this.saving.set(true);

    try {
      const user = this.firebaseService.getCurrentUser();
      if (user) {
        await this.firebaseService.updateUserProfile(user.uid, this.profile());
        this.snackBar.open('Profile updated successfully', 'Close', { duration: 3000 });
      }
    } catch (error) {
      this.snackBar.open('Error updating profile', 'Close', { duration: 3000 });
    } finally {
      this.saving.set(false);
    }
  }

  openInstagram(): void {
    const instagramId = this.profile().instagramId;
    if (instagramId) {
      window.open(`https://instagram.com/${instagramId}`, '_blank');
    }
  }

  confirmDelete(): void {
    const dialogRef = this.dialog.open(DeleteConfirmDialogComponent);

    dialogRef.afterClosed().subscribe(async (result) => {
      if (result) {
        await this.deleteAccount();
      }
    });
  }

  async deleteAccount(): Promise<void> {
    try {
      await this.firebaseService.deleteAccount();
      this.snackBar.open('Account deleted successfully', 'Close', { duration: 3000 });
    } catch (error: any) {
      this.snackBar.open(error.message || 'Error deleting account', 'Close', { duration: 3000 });
    }
  }
}
