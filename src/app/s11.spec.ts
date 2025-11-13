import { TestBed } from '@angular/core/testing';

import { S11 } from './s11';

describe('S11', () => {
  let service: S11;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S11);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
