import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C17 } from './c17';

describe('C17', () => {
  let component: C17;
  let fixture: ComponentFixture<C17>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C17]
    })
    .compileComponents();

    fixture = TestBed.createComponent(C17);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
