import { computed, effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Language {
  currentLanguage = signal<'EN' | 'FR'>('EN');

  apiLanguageParam = computed(() => {
    switch(this.currentLanguage()) {
      case 'FR': return 'fr-FR';
      default: return 'en';
    }
  });
}
