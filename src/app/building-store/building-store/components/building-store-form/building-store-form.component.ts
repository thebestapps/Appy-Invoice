import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BeginingBalance } from 'src/app/begining-balance-client-vendor/models/beginingBalance-model';
import { BalanceCommunicationService } from 'src/app/begining-balance-client-vendor/services/balance-communication.service';

@Component({
  selector: 'app-building-store-form',
  templateUrl: './building-store-form.component.html',
  styleUrls: ['./building-store-form.component.scss'],
})
export class BuildingStoreFormComponent implements OnInit {

  beginingForm: FormGroup;
  isActiveId: boolean;
  currentID: number;
  btnName: string;

  constructor(
    private fb: FormBuilder,
    private translate: TranslateService,
    private service: BalanceCommunicationService,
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

  buildForm(): FormGroup {
    return this.fb.group({
      user_number: [null], //number
      building_no: [null], //number
      aName: [null], //text
      eName: [null], //text
      eng_description: [null], //number
      arb_description: [null], //number
      file_no: [null], //number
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
