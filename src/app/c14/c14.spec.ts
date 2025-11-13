import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C14 } from './c14';

describe('C14', () => {
  let component: C14;
  let fixture: ComponentFixture<C14>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C14]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C14);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
