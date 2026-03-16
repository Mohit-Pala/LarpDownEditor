import { computed, effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TextContainer {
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
    console.log('diddy')
    return text;
  }
}
