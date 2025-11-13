import { TestBed } from '@angular/core/testing';

import { S4 } from './s4';

describe('S4', () => {
  let service: S4;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S4);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
