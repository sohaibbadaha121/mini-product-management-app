import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Foteer } from './foteer';

describe('Foteer', () => {
  let component: Foteer;
  let fixture: ComponentFixture<Foteer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Foteer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Foteer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
