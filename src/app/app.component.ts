import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { parse } from 'parse-gedcom';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  parsedJson: any = null;
  fileName = '';
  error = '';

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.fileName = file.name;
    this.error = '';

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const content = reader.result as string;
        const tree = parse(content);
        this.parsedJson = tree;
      } catch (e) {
        this.error = 'Erreur lors du parsing du fichier GEDCOM.';
        console.error(e);
      }
    };
    reader.readAsText(file, 'utf-8');
  }
}