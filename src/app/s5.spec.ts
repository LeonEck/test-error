import { TestBed } from '@angular/core/testing';

import { S5 } from './s5';

describe('S5', () => {
  let service: S5;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S5);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
