import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C18 } from './c18';

describe('C18', () => {
  let component: C18;
  let fixture: ComponentFixture<C18>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C18]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C18);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
