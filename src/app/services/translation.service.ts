import { Injectable, signal } from '@angular/core';
import { TRANSLATIONS } from '../utils/translations';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  currentLang = signal<'es' | 'us'>('es');

  setLanguage(lang: 'es' | 'us') {
    this.currentLang.set(lang);
  }

  translate(key: string): string {
    const lang = this.currentLang();
    const dictionary = TRANSLATIONS[lang];

    const keys = key.split('.');

    let result = dictionary;
    for (const k of keys) {
      if (result && result[k]) {
        result = result[k];
      } else {
        return key;
      }
    }

    return result as any as string;
  }
}
