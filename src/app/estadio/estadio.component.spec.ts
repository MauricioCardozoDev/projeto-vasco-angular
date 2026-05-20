import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Estadio } from './estadio.component';

describe('Estadio', () => {
  let component: Estadio;
  let fixture: ComponentFixture<Estadio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Estadio],
    }).compileComponents();

    fixture = TestBed.createComponent(Estadio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
