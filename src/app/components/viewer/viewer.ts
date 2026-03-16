import { Component, inject } from '@angular/core';
import { TextContainer } from '../../text-container';
import { FormsModule } from "@angular/forms";
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-viewer',
  imports: [FormsModule],
  templateUrl: './viewer.html',
  styleUrl: './viewer.css',
})
export class Viewer {

  // dom sanitizer
  private _sanitizer = inject(DomSanitizer);

  constructor(public textContainer: TextContainer) {}

  get parsedText() {
    return this._sanitizer.bypassSecurityTrustHtml(this.textContainer.parsedText);
  }
}
