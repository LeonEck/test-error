import { TestBed } from '@angular/core/testing';

import { S9 } from './s9';

describe('S9', () => {
  let service: S9;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S9);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
