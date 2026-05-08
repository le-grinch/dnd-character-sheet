import { computed, effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Language {
  currentLanguage = signal<'EN' | 'FR'>('EN');

  constructor() {
    effect(() => {
      console.log(this.currentLanguage());
    });
  }

  apiLanguageParam = computed(() => {
    switch(this.currentLanguage()) {
      case 'FR': return 'fr-FR';
      default: return 'en';
    }
  });
}
