import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatToolbarModule],
  template: `
    <mat-toolbar class="header">
      <div class="header-left">
        <div class="logo">AD</div>
        <span class="app-name">Ajay Dhurwe</span>
      </div>

      <div class="header-right">
        <button mat-icon-button (click)="themeService.toggleTheme()" class="theme-toggle">
          <mat-icon>{{ themeService.isDarkMode() ? 'light_mode' : 'dark_mode' }}</mat-icon>
        </button>
        <a href="https://instagram.com" target="_blank" mat-icon-button>
          <mat-icon>photo_camera</mat-icon>
        </a>
        <a href="https://facebook.com" target="_blank" mat-icon-button>
          <mat-icon>facebook</mat-icon>
        </a>
        <a href="https://twitter.com" target="_blank" mat-icon-button>
          <mat-icon>telegram</mat-icon>
        </a>
        <a href="https://linkedin.com" target="_blank" mat-icon-button>
          <mat-icon>business</mat-icon>
        </a>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 16px;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: var(--header-bg);
      color: var(--text-color);
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .logo {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 18px;
    }

    .app-name {
      font-size: 20px;
      font-weight: 600;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .theme-toggle {
      margin-right: 8px;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    @media (max-width: 600px) {
      .app-name {
        font-size: 16px;
      }

      .logo {
        width: 36px;
        height: 36px;
        font-size: 16px;
      }

      .header-right {
        gap: 0;
      }
    }
  `]
})
export class HeaderComponent {
  constructor(public themeService: ThemeService) {}
}
