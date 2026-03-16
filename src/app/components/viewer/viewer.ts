import { Component } from '@angular/core';
import { TextContainer } from '../../text-container';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-viewer',
  imports: [FormsModule],
  templateUrl: './viewer.html',
  styleUrl: './viewer.css',
})
export class Viewer {
  constructor(public textContainer: TextContainer) {}
}
