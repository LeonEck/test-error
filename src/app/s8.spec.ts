import { TestBed } from '@angular/core/testing';

import { S8 } from './s8';

describe('S8', () => {
  let service: S8;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S8);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
