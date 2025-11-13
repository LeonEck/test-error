import { TestBed } from '@angular/core/testing';

import { S19 } from './s19';

describe('S19', () => {
  let service: S19;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S19);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
