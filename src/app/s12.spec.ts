import { TestBed } from '@angular/core/testing';

import { S12 } from './s12';

describe('S12', () => {
  let service: S12;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S12);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
