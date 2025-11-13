import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C16 } from './c16';

describe('C16', () => {
  let component: C16;
  let fixture: ComponentFixture<C16>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C16]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C16);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
