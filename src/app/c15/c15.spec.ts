import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C15 } from './c15';

describe('C15', () => {
  let component: C15;
  let fixture: ComponentFixture<C15>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C15]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C15);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
