import { TestBed } from '@angular/core/testing';

import { S20 } from './s20';

describe('S20', () => {
  let service: S20;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S20);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
