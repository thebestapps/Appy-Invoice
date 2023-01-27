import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BeginingBalance } from 'src/app/begining-balance-client-vendor/models/beginingBalance-model';
import { BalanceCommunicationService } from 'src/app/begining-balance-client-vendor/services/balance-communication.service';
import { BuildingStore } from '../../models/building-store.model';
import { ApiBuildingStoreService } from '../../services/api-building-store.service';

@Component({
  selector: 'app-building-store-form',
  templateUrl: './building-store-form.component.html',
  styleUrls: ['./building-store-form.component.scss'],
})
export class BuildingStoreFormComponent implements OnInit {
  initialFormValue: any = {};
  selectedTabIndex: number = 0;
  beginingForm: FormGroup;
  isActiveId: boolean;
  currentID: number;
  btnName: string;
  totalCount: any;

  constructor(
    private fb: FormBuilder,
    private translate: TranslateService,
    private service: BalanceCommunicationService,
    private service_: ApiBuildingStoreService,
    private router: ActivatedRoute,
    private route: Router
  ) {}

  ngOnInit() {
    this.beginingForm = this.buildForm();
    this.service.getActivatedIdDData().subscribe((res: BeginingBalance) => {
      res.dateG = new Date(res.dateG);
      this.service.sendIsInfoPageActive(true);
      this.beginingForm.patchValue(res);
    });
    this.router.params.subscribe((res: any) => {
      this.currentID = +res?.id;
      if (Object.values(res).length) {
        this.isActiveId = true;
        setTimeout(() => {
          this.service.sendCurrrentID(+res.id);
        }, 800);
      } else {
        this.isActiveId = false;
      }
    });
    if (this.isActiveId) {
      this.translate.get('addNew').subscribe((res) => {
        this.btnName = res;
      });
    } else {
      this.translate.get('goToRecords').subscribe((res) => {
        this.btnName = res;
      });
    }
  }

  nextOrSubmitForm() {
    // if (index !== 3) {
    //   ++this.selectedTabIndex;
    // }
    let finalValue: BuildingStore;
    // const finalGeneralValue = this.beginingForm.value.general ?? this.initialFormValue.generalFormValue;
    // const finalOptionsValue = this.beginingForm.value.options ?? this.initialFormValue.optionsFormValue;
    // const finalBasicValue = this.beginingForm.value.basicForm ?? this.initialFormValue.basicFormValue;
    // const finalGAZTValue = this.beginingForm.value.gaztInformation ?? this.initialFormValue.gaztFormValue;
    const finalGAZTValue = this.beginingForm.value;
    finalValue = { ...finalGAZTValue };
    console.log('dfsfds----------',finalValue);
    
    if (finalValue.buildingNo) {
      console.log('dfsfds----------',finalValue);
      this.updateClientVendor(finalValue, true);
    } else {

      this.saveClientVendor(finalValue, true);
    }
  }

  saveClientVendor(value: BuildingStore, toNavigate: boolean = false) {
    console.log('value----------',value);
    this.service_.createBuildingStore(value).then((res) => {
      console.log('buliding', res);
      if (toNavigate) {
        // this.getTotalCount();
        // this.navigateToURL(res.lastId);
        value.buildingNo = res.lastId;

        // this.patchDataToForm(value);
      }
    });
  }

  updateClientVendor(value: BuildingStore, toNavigate: boolean = false) {
    this.service_.updateClientVendorBalance(value).then((res) => {
      if (toNavigate) {
        this.getTotalCount();
        // this.navigateToURL(res.clientVendorNo);
        // this.patchDataToForm(res);
      }
    });
  }

  getTotalCount() {
    this.service_.getTotalCount().then((res) => {
      this.totalCount = Object.values(res[0])[0];
    });
  }

  buildForm(): FormGroup {
    return this.fb.group({
      userNumber: [null], //number
      // buildingNo: [null], //number
      aName: [null], //text
      eName: [null], //text
      eDescription: [null], //number
      aDescription: [null], //number
      fileNo: [null], //number
      note: [null], //number
      address: [null], //number
    });
  }

  saveBeginingBalance() {
    this.service.sendBalanceData(this.beginingForm.getRawValue());
  }

  cancelOrReset() {
    if (this.isActiveId) {
      this.route.navigate([
        `client-vendor-begining-balance/clientVendorBeginingBalance/`,
      ]);
    } else {
      this.beginingForm.reset();
    }
  }

  navigate() {
    if (this.isActiveId) {
      // this.btnName = 'goToRecords';
      this.translate.get('goToRecords').subscribe((res) => {
        this.btnName = res;
      });
      this.service.sendIsInfoPageActive(false);
      this.route.navigate([
        `client-vendor-begining-balance/clientVendorBeginingBalance/`,
      ]);
    } else {
      // this.btnName = 'addNew';
      this.translate.get('addNew').subscribe((res) => {
        this.btnName = res;
      });
      this.service.sendIsInfoPageActive(true);
      this.route.navigate([
        `client-vendor-begining-balance/clientVendorBeginingBalance/${1}`,
      ]);
    }
    console.log(this.btnName);
  }

  deleteBeginingBal() {
    this.service.sendIsInfoPageActive(false);
    this.service.sendDeleteID(this.currentID);
  }
}
