import { TestBed } from '@angular/core/testing';

import { S17 } from './s17';

describe('S17', () => {
  let service: S17;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S17);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
