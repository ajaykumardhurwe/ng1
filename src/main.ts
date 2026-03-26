import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from './components/header.component';
import { HomeComponent } from './components/home.component';
import { SearchComponent } from './components/search.component';
import { PostComponent } from './components/post.component';
import { ReelsComponent } from './components/reels.component';
import { MoreComponent } from './components/more.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatIconModule,
    HeaderComponent,
    HomeComponent,
    SearchComponent,
    PostComponent,
    ReelsComponent,
    MoreComponent
  ],
  template: `
    <div [class]="themeService.getThemeClass()">
      <app-header></app-header>

      <div class="content-wrapper">
        <mat-tab-group
          [selectedIndex]="selectedTab()"
          (selectedIndexChange)="selectedTab.set($event)"
          class="bottom-tabs"
          animationDuration="300ms">

          <mat-tab>
            <ng-template mat-tab-label>
              <mat-icon>home</mat-icon>
              <span class="tab-label">Home</span>
            </ng-template>
            <app-home></app-home>
          </mat-tab>

          <mat-tab>
            <ng-template mat-tab-label>
              <mat-icon>search</mat-icon>
              <span class="tab-label">Search</span>
            </ng-template>
            <app-search></app-search>
          </mat-tab>

          <mat-tab>
            <ng-template mat-tab-label>
              <mat-icon>add_circle</mat-icon>
              <span class="tab-label">Post</span>
            </ng-template>
            <app-post></app-post>
          </mat-tab>

          <mat-tab>
            <ng-template mat-tab-label>
              <mat-icon>movie</mat-icon>
              <span class="tab-label">Reels</span>
            </ng-template>
            <app-reels></app-reels>
          </mat-tab>

          <mat-tab>
            <ng-template mat-tab-label>
              <mat-icon>menu</mat-icon>
              <span class="tab-label">More</span>
            </ng-template>
            <app-more></app-more>
          </mat-tab>
        </mat-tab-group>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
    }

    .content-wrapper {
      padding-top: 64px;
      padding-bottom: 72px;
      min-height: calc(100vh - 64px);
    }

    .bottom-tabs {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      background: var(--header-bg);
      box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
    }

    .bottom-tabs ::ng-deep .mat-mdc-tab-labels {
      justify-content: space-around;
      border-top: 1px solid var(--border-color);
    }

    .bottom-tabs ::ng-deep .mat-mdc-tab {
      min-width: 60px;
      padding: 0 8px;
      height: 64px;
    }

    .bottom-tabs ::ng-deep .mat-mdc-tab-label-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .bottom-tabs ::ng-deep .mat-mdc-tab .mat-icon {
      margin: 0;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }

    .tab-label {
      font-size: 12px;
      font-weight: 500;
    }

    .bottom-tabs ::ng-deep .mat-mdc-tab-body-wrapper {
      height: calc(100vh - 136px);
      overflow-y: auto;
    }

    @media (max-width: 600px) {
      .content-wrapper {
        padding-top: 56px;
        padding-bottom: 60px;
      }

      .bottom-tabs ::ng-deep .mat-mdc-tab {
        height: 56px;
        min-width: 50px;
      }

      .tab-label {
        font-size: 10px;
      }

      .bottom-tabs ::ng-deep .mat-mdc-tab .mat-icon {
        font-size: 20px;
        width: 20px;
        height: 20px;
      }

      .bottom-tabs ::ng-deep .mat-mdc-tab-body-wrapper {
        height: calc(100vh - 116px);
      }
    }
  `]
})
export class App {
  selectedTab = signal(0);

  constructor(public themeService: ThemeService) {}
}

bootstrapApplication(App, {
  providers: [provideAnimations()]
});
