import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Decoder {

  private _inputString = signal<string>('');

  // \n s, if 2 or more then make them 2 \ns
  public parseAndCondenseNewLineChars(inputString: string): string {
    return inputString.replace(/\n\n+/g, '\n\n');
  }

  // split string into array, alongside with the newline chars themselves
  public makeNewLineSplitArray(inputString: string): string[] {
    return inputString.split(/(\n)/).filter(segment => segment !== '');
  }

  

  // for loop, for each of the segments, try to parse md

  public parseInputString(inputString: string): string {
    
    const segments = this.makeNewLineSplitArray(this.parseAndCondenseNewLineChars(inputString));
    
    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      if (segment === '\n') {
        segments[i] = '<br>';
      }

      // check headers
      if (segment.startsWith('#')) {
        segments[i] = this.handleHeading(segment);
      }
    }

    return segments.join('');

  }


  public handleHeading(segment: string) {
    // get num of consecituve #s
    let level = 0;
    for (let i = 0; i < segment.length; i++) {
      if (segment[i] === '#') {
        level++;
      } else {
        break;
      }
    }

    // check if space bw # and text
    if (segment[level] !== ' ') {
      return segment
    }
    
    // remove #s and the space
    segment = segment.slice(level + 1);

    return "<h" + level + " class='" + this.getTailwindHSizes(level).join(' ') + "'>" + segment + "</h" + level + ">";
  }

  public getTailwindHSizes(level: number): string[] {
    switch (level) {
      case 1:
        return ['text-4xl', 'font-bold'];
      case 2:
        return ['text-2xl', 'font-bold'];
      case 3:
        return ['text-xl', 'font-bold'];
      case 5:
        return ['text-sm', 'font-bold'];
      case 6:
        return ['text-xs', 'font-bold'];
      default:
        return ['text-base', 'font-bold'];
    }
  }
}
