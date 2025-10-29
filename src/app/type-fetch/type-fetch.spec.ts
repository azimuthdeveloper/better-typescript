import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeFetch } from './type-fetch';

describe('TypeFetch', () => {
  let component: TypeFetch;
  let fixture: ComponentFixture<TypeFetch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeFetch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypeFetch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
