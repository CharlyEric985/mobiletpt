import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NegocierPage } from './negocier.page';

describe('NegocierPage', () => {
  let component: NegocierPage;
  let fixture: ComponentFixture<NegocierPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NegocierPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
