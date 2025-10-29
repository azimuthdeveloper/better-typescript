import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Enums } from './enums';

describe('Enums', () => {
  let component: Enums;
  let fixture: ComponentFixture<Enums>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Enums]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Enums);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
