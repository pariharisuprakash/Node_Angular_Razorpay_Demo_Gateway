import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PamntRazrpayComponent } from './pamnt-razrpay.component';

describe('PamntRazrpayComponent', () => {
  let component: PamntRazrpayComponent;
  let fixture: ComponentFixture<PamntRazrpayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PamntRazrpayComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PamntRazrpayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
