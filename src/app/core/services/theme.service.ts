import { Injectable, effect, inject, signal, DOCUMENT } from '@angular/core';
import { StorageService } from './storage.service';

export type Theme = 'light' | 'dark';

/** Tema claro/oscuro. Aplica la clase `dark` en <html> y recuerda la preferencia. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(StorageService);

  readonly theme = signal<Theme>(this.storage.get<Theme>('theme') ?? this.systemPreference());

  constructor() {
    effect(() => {
      const theme = this.theme();
      this.document.documentElement.classList.toggle('dark', theme === 'dark');
      this.storage.set('theme', theme);
    });
  }

  toggle(): void {
    this.theme.update(t => (t === 'dark' ? 'light' : 'dark'));
  }

  private systemPreference(): Theme {
    return this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
}
