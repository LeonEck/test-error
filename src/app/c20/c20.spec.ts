import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C20 } from './c20';

describe('C20', () => {
  let component: C20;
  let fixture: ComponentFixture<C20>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C20]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C20);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
