import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C19 } from './c19';

describe('C19', () => {
  let component: C19;
  let fixture: ComponentFixture<C19>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C19]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C19);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
