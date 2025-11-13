import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C13 } from './c13';

describe('C13', () => {
  let component: C13;
  let fixture: ComponentFixture<C13>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C13]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C13);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
