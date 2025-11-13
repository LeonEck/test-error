import { TestBed } from '@angular/core/testing';

import { S2 } from './s2';

describe('S2', () => {
  let service: S2;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S2);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
