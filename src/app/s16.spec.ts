import { TestBed } from '@angular/core/testing';

import { S16 } from './s16';

describe('S16', () => {
  let service: S16;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(S16);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
