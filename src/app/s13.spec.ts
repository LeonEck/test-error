import { TestBed } from '@angular/core/testing';

import { S13 } from './s13';

describe('S13', () => {
  let service: S13;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S13);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
