import { TestBed } from '@angular/core/testing';

import { S6 } from './s6';

describe('S6', () => {
  let service: S6;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S6);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
