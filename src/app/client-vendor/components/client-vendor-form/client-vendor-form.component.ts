import { ChangeDetectorRef, Component, HostBinding, OnInit, setTestabilityGetter } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientVendor } from '../../models/client-vendor.model';
import { ApiClientVendorService } from '../../services/api-client-vendor.service';

@Component({
  selector: 'app-client-vendor-form',
  templateUrl: './client-vendor-form.component.html',
  styleUrls: ['./client-vendor-form.component.scss']
})
export class ClientVendorFormComponent implements OnInit {

  @HostBinding('class') classes = 'd-flex flex-column h-100 overflow-hidden';

  initialFormValue: any = {};

  clientVendorForm: FormGroup;
  selectedTabIndex: number = 0;
  totalCount: any;
  activePageID: number;
  isDetailShown: boolean = false;

  constructor(private fb: FormBuilder, private apiService: ApiClientVendorService, private router: Router,
    private route: ActivatedRoute, private cd: ChangeDetectorRef) { }

  ngOnInit() {
    this.clientVendorForm = this.buildClientVendorForm();
    this.getData();
    this.getTotalCount()
  }

  showDetails() {
    if (this.isDetailShown) {
      this.router.navigate([`client-vendor/client-vendor-form`]);
    } else {
      this.navigateToURL(1);
    }
  }

  firstID() {
    this.activePageID = 1
    this.navigateToURL(1);
    this.getDetailsById(1);
  }

  lastID() {
    this.navigateToURL(this.totalCount);
    this.getDetailsById(this.totalCount);
  }

  previousID() {
    if (this.activePageID != 1) {
      this.activePageID--;
      this.navigateToURL(this.activePageID);
      this.getDetailsById(this.activePageID);
    }
  }

  nextID() {
    if (this.activePageID != this.totalCount) {
      this.activePageID++;
      this.navigateToURL(this.activePageID);
      this.getDetailsById(this.activePageID);
    }
  }

  getTotalCount() {
    this.apiService.getTotalCount().then(res => {
      this.totalCount = Object.values(res[0])[0];
    });
  }

  getData() {
    this.route.params.subscribe((res: any) => {
      const id = +res?.id
      if (id) {
        this.activePageID = id
        this.navigateToURL(id);
        this.getDetailsById(id)
        this.isDetailShown = true;
      } else {
        this.isDetailShown = false;
        this.router.navigate([`client-vendor/client-vendor-form`]);
      }
    });
  }

  getDetailsById(id: number) {
    this.apiService.getClientVendorByID(id).then((res: ClientVendor) => {
      this.patchDataToForm(res);
      this.cd.detectChanges();
    });
  }

  patchDataToForm(data: ClientVendor) {
    this.clientVendorForm.controls['basicForm'].patchValue({
      clientVendorNo: data.clientVendorNo,
      typeOfClientOrVendor: data.typeOfClientOrVendor,
      userNumber: data.userNumber,
      eName: data.eName,
      aName: data.aName,
      eDescription: data.eDescription,
      aDescription: data.aDescription,
      VATID: data.VATID,
    });
    this.clientVendorForm.controls['general'].patchValue({
      mainContract1: data.mainContract1,
      mainContract2: data.mainContract2,
      mainContract3: data.mainContract3,
      mainContract4: data.mainContract4,
      accountNo: data.accountNo,
      IDCard: data.IDCard,
      address: data.address,
      warnMaxBalance: data.warnMaxBalance,
      warnMinBalance: data.warnMinBalance,
      maxBalanceAllowed: data.maxBalanceAllowed,
      minBalanceAllowed: data.minBalanceAllowed,
      note: data.note
    });
    this.clientVendorForm.controls['options'].patchValue({
      discountPercentage: data.discountPercentage
    });
    this.clientVendorForm.controls['gaztInformation'].patchValue({
      appartmentNum: data.appartmentNum,//number
      street_Eng: data.street_Eng,//text
      street_Arb: data.street_Arb,//text
      district_Eng: data.district_Eng,//text
      district_Arabic: data.district_Arabic,//text
      city_Eng: data.city_Eng,//text
      city_Arb: data.city_Arb,//text
      country_Eng: data.country_Eng,//text
      country_Arb: data.country_Arb,//text
      POBoxAdditionalNum: data.POBoxAdditionalNum,//number,
      POBox: data.POBox,//number
      secondBusinessID: data.secondBusinessID,//text
      secondBusinessIDType: data.secondBusinessIDType,//text
    });
  }


  nextOrSubmitForm(index: number) {
    if (index !== 3) {
      ++this.selectedTabIndex;
    }
    let finalValue: ClientVendor;
    const finalGeneralValue = this.clientVendorForm.value.general ?? this.initialFormValue.generalFormValue;
    const finalOptionsValue = this.clientVendorForm.value.options ?? this.initialFormValue.optionsFormValue;
    const finalBasicValue = this.clientVendorForm.value.basicForm ?? this.initialFormValue.basicFormValue;
    const finalGAZTValue = this.clientVendorForm.value.gaztInformation ?? this.initialFormValue.gaztFormValue;
    finalValue = { ...finalGeneralValue, ...finalOptionsValue, ...finalBasicValue, ...finalGAZTValue };
    if (finalValue.clientVendorNo) {
      this.updateClientVendor(finalValue, true);
    } else {
      this.saveClientVendor(finalValue, true);
    }
  }

  saveClientVendor(value: ClientVendor, toNavigate: boolean = false) {
    this.apiService.createClientVendor(value).then((res) => {
      if (toNavigate) {
        // this.getTotalCount();
        this.navigateToURL(res.lastId);
        value.clientVendorNo = res.lastId
        this.patchDataToForm(value);
      }
    });
  }

  updateClientVendor(value: ClientVendor, toNavigate: boolean = false) {
    this.apiService.updateClientVendorBalance(value).then((res) => {
      if (toNavigate) {
        this.getTotalCount();
        this.navigateToURL(res.clientVendorNo);
        this.patchDataToForm(res);
      }
    });
  }

  navigateToURL(id: number) {
    this.router.navigate([`client-vendor/client-vendor-form/${id}`]);
  }

  previousTab(index: number) {
    if (index !== 0) {
      --this.selectedTabIndex;
    }
  }

  buildClientVendorForm(): FormGroup {
    return this.fb.group({
      basicForm: [],
      general: [],
      options: [],
      gaztInformation: []
    });
  }

  getGeneralInitialValue(generalFormValue: any) {
    this.initialFormValue.generalFormValue = generalFormValue;
  }
  getOptionsInitialValue(optionsFormValue: any) {
    this.initialFormValue.optionsFormValue = optionsFormValue;
  }
  getBasicInitialValue(basicFormValue: any) {
    this.initialFormValue.basicFormValue = basicFormValue;
  }
  getGaztInitialValue(gaztFormValue: any) {
    this.initialFormValue.gaztFormValue = gaztFormValue;
  }
}
