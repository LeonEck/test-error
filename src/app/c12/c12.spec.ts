import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C12 } from './c12';

describe('C12', () => {
  let component: C12;
  let fixture: ComponentFixture<C12>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C12]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C12);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
