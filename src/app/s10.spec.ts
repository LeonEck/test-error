import { TestBed } from '@angular/core/testing';

import { S10 } from './s10';

describe('S10', () => {
  let service: S10;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S10);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
