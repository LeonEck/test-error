import { TestBed } from '@angular/core/testing';

import { S18 } from './s18';

describe('S18', () => {
  let service: S18;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S18);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
