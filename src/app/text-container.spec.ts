import { TestBed } from '@angular/core/testing';

import { TextContainer } from './text-container';

describe('TextContainer', () => {
  let service: TextContainer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TextContainer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
