import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { BeginingBalanceClientVendorComponent } from './begining-balance-client-vendor.component';

describe('BeginingBalanceClientVendorComponent', () => {
  let component: BeginingBalanceClientVendorComponent;
  let fixture: ComponentFixture<BeginingBalanceClientVendorComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ BeginingBalanceClientVendorComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(BeginingBalanceClientVendorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
