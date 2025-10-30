import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unions } from './unions';

describe('Unions', () => {
  let component: Unions;
  let fixture: ComponentFixture<Unions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Unions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
