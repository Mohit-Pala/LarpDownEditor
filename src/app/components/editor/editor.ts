import { Component } from '@angular/core';
import { TextContainer } from '../../text-container';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editor',
  imports: [FormsModule],
  templateUrl: './editor.html',
  styleUrl: './editor.css',
})
export class Editor {
  constructor(public textContainer: TextContainer) {}
}
