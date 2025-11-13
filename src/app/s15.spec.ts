import { TestBed } from '@angular/core/testing';

import { S15 } from './s15';

describe('S15', () => {
  let service: S15;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S15);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
