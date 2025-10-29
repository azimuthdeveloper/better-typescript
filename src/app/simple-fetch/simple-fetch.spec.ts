import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleFetch } from './simple-fetch';

describe('SimpleFetch', () => {
  let component: SimpleFetch;
  let fixture: ComponentFixture<SimpleFetch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleFetch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimpleFetch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
