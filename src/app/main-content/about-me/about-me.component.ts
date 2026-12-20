import { Component } from '@angular/core';
import { LanguageService } from '../../shared/language/language.component';

@Component({
  selector: 'app-about-me',
  standalone: true,
  imports: [],
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.scss'
})
export class AboutMeComponent {
  constructor(private languageService: LanguageService) { }

  get isEnglish(): boolean {
    return this.languageService.getLanguage();
  }

  aboutMeEn = `I am a qualified IT specialist in application development and a 
  passionate Fullstack Developer with a strong interest in modern web applications. 
  My expertise includes frontend development with JavaScript, TypeScript, React, 
  Angular and Vue.js, as well as backend development with Python, Django, PHP and Symfony. 
  I enjoy building reliable, well-structured solutions and value clean code, 
  teamwork and continuous learning..`;

  aboutMeDe = `Ich bin ausgebildeter Fachinformatiker für Anwendungsentwicklung 
  und Fullstack Developer mit Begeisterung für moderne Webanwendungen. Meine Schwerpunkte 
  liegen in der Frontend-Entwicklung mit JavaScript, TypeScript, React, Angular und Vue.js 
  sowie im Backend mit Python, Django, PHP und Symfony. Ich entwickle gerne durchdachte, 
  zuverlässige Lösungen und lege großen Wert auf sauberen Code, 
  Teamarbeit und kontinuierliche Weiterentwicklung`;
}
