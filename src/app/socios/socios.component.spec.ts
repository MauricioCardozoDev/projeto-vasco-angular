import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Socios } from './socios.component';

describe('Socios', () => {
  let component: Socios;
  let fixture: ComponentFixture<Socios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Socios],
    }).compileComponents();

    fixture = TestBed.createComponent(Socios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
