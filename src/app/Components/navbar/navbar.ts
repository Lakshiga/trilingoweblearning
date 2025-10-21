import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslateModule],
  templateUrl: './navbar.html',
})
export class Navbar {
  isMenuOpen = false;
  isLangMenuOpen = false;
  selectedLanguage = 'English';
  private hideTimeout: any = null;

  languages = [
    { code: 'en', name: 'English', displayName: 'English' },
    { code: 'ta', name: 'Tamil', displayName: 'தமிழ்' },
    { code: 'si', name: 'Sinhala', displayName: 'සිංහල' },
  ];

  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('en');
  }


  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleLanguageMenu() {
    this.isLangMenuOpen = !this.isLangMenuOpen;
  }

  showLanguageMenu() {
    // Clear any existing timeout
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
    this.isLangMenuOpen = true;
  }

  hideLanguageMenu() {
    // Add a delay before hiding the menu
    this.hideTimeout = setTimeout(() => {
      this.isLangMenuOpen = false;
    }, 300); // 300ms delay
  }

  keepLanguageMenuOpen() {
    // Clear timeout when hovering over the dropdown itself
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
  }

  setLanguage(langCode: string) {
    const lang = this.languages.find(l => l.code === langCode);
    this.selectedLanguage = lang ? lang.displayName : 'English';
    this.translate.use(langCode);
    this.isLangMenuOpen = false;
  }

  onLanguageSelect(event: Event) {
    const select = event.target as HTMLSelectElement;
    const langCode = select.value;
    this.setLanguage(langCode);
  }
}
