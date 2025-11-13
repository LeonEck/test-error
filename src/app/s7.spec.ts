import { TestBed } from '@angular/core/testing';

import { S7 } from './s7';

describe('S7', () => {
  let service: S7;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S7);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
