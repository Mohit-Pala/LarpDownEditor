import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Decoder } from './services/decoder';

@Injectable({
  providedIn: 'root',
})
export class TextContainer {

  decoder = inject(Decoder);

  _text = signal<string>('');
  _parsedText = computed(() => this.parse(this._text()));

  get text() {
    return this._text();
  }
  
  get parsedText() {
    return this._parsedText();
  }

  set text(value: string) {
    this._text.set(value);
  }

  private parse(text: string): string {
    // console.log('diddy')
    return this.decoder.parseInputString(text);
  }
}
