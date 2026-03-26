import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="webview-container">
        <h2>Search</h2>
        <p>Web view container ready for content</p>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
    }

    .webview-container {
      min-height: 400px;
      border: 2px dashed var(--border-color);
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: var(--card-bg);
      color: var(--text-color);
    }

    h2 {
      margin: 0 0 8px 0;
      font-size: 24px;
    }

    p {
      margin: 0;
      opacity: 0.7;
    }
  `]
})
export class SearchComponent {}
