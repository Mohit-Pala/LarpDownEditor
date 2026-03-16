import { TestBed } from '@angular/core/testing';

import { Decoder } from './decoder';

describe('Decoder', () => {
  let service: Decoder;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Decoder);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('parseAndCondenseNewLineChars', () => {
    it('should make 3 to 2', () => {
      const input = '\n\n\n';
      const expected = '\n\n';
      expect(service.parseAndCondenseNewLineChars(input)).toBe(expected);
    });

    it('should keep 2 as 2', () => {
      const input = '\n\n';
      const expected = '\n\n';
      expect(service.parseAndCondenseNewLineChars(input)).toBe(expected);
    });

    it('should keep 1 as 1', () => {
      const input = '\n';
      expect(service.parseAndCondenseNewLineChars(input)).toBe(input);
    });
  });

  describe('makeNewLineSplitArray', () => {
    it('should split newlines into array, alongside with the newline chars themselves', () => {
      const input = 'imposter\nis\nsus';
      const expected = ['imposter', '\n', 'is', '\n', 'sus'];
      expect(service.makeNewLineSplitArray(input)).toEqual(expected);
    });

    it('should handle multiple newlines', () => {
      const input = 'hey\nwatch\nthis\n\ni\nhave\n\nskibidi\nrizz';
      const expected = ['hey', '\n', 'watch', '\n', 'this', '\n', '\n', 'i', '\n', 'have', '\n', '\n', 'skibidi', '\n', 'rizz'];
      expect(service.makeNewLineSplitArray(input)).toEqual(expected);
    });
  });

  describe('handleHeading', () => {
    it('h1', () => {
      const input = '# Oh Nooooo!';
      const expected = '<h1>Oh Nooooo!</h1>';
      expect(service.handleHeading(input)).toBe(expected);
    });

    it('h2', () => {
      const input = '## Like to use Skibidi Rizz on adam to ruin his day!';
      const expected = '<h2>Like to use Skibidi Rizz on adam to ruin his day!</h2>';
      expect(service.handleHeading(input)).toBe(expected);
    });

    it('bro fucked the formatting', () => {
      const input = '##Like to use Skibidi Rizz on adam to ruin his day!';
      const expected = '##Like to use Skibidi Rizz on adam to ruin his day!';
      expect(service.handleHeading(input)).toBe(expected);
    });
  });
});
