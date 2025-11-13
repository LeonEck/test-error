import { TestBed } from '@angular/core/testing';

import { S14 } from './s14';

describe('S14', () => {
  let service: S14;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S14);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
