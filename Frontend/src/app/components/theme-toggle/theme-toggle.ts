import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="theme-toggle" (click)="toggleTheme()" [title]="isDark ? 'Modo Claro' : 'Modo Escuro'">
      <span class="icon">{{ isDark ? '☀️' : '🌙' }}</span>
    </button>
  `,
  styles: [`
    .theme-toggle {
      background: var(--bg-tertiary);
      border: 2px solid var(--border-color);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      padding: 0;
      margin: 0;
      line-height: 1;

      &:hover {
        transform: scale(1.1);
        border-color: var(--primary);
        background: var(--primary-light);
      }

      &:active {
        transform: scale(0.95);
      }

      .icon {
        font-size: 1.25rem;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
      }
    }
  `]
})
export class ThemeToggle implements OnInit {
  isDark = false;

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe(isDark => {
      this.isDark = isDark;
    });
  }

  toggleTheme(): void {
    this.themeService.toggleDarkMode();
  }
}
