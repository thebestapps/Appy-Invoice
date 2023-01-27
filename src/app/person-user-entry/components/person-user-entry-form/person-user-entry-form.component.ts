import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BeginingBalance } from 'src/app/begining-balance-client-vendor/models/beginingBalance-model';
import { BalanceCommunicationService } from 'src/app/begining-balance-client-vendor/services/balance-communication.service';
import { UserEntry } from '../../models/user-entry.model';
import { ApiUserEntryService } from '../../services/api-user-entry.service';
// import { BeginingBalance } from '../../models/beginingBalance-model';
// import { BalanceCommunicationService } from '../../services/balance-communication.service';
@Component({
  selector: 'app-person-user-entry-form',
  templateUrl: './person-user-entry-form.component.html',
  styleUrls: ['./person-user-entry-form.component.scss'],
})
export class PersonUserEntryFormComponent implements OnInit {
  beginingForm: FormGroup;
  isActiveId: boolean;
  currentID: number;
  btnName: string;
  totalCount: any;

  columnDefs = [
    { field: 'UserNumber' },
    { field: 'aName' },
    { field: 'eName' },
    { field: 'Contact1' },
    { field: 'User' },
    { field: 'Login' },
  ];

  rowData = [
    {
      UserNumber: 1,
      aName: 'Celica',
      eName: 35000,
      Contact1: '46675654',
      User: 'Celica',
      Login: 'user',
    },
    {
      UserNumber: 2,
      aName: 'Celica',
      eName: 35000,
      Contact1: '65746364',
      User: 'Celica',
      Login: 'user',
    },
    {
      UserNumber: 3,
      aName: 'Celica',
      eName: 35000,
      Contact1: '46675654',
      User: 'Celica',
      Login: 'admin',
    },
    {
      UserNumber: 4,
      aName: 'Celica',
      eName: 35000,
      Contact1: '4564563',
      User: 'Celica',
      Login: 'user',
    },
    {
      UserNumber: 5,
      aName: 'Celica',
      eName: 35000,
      Contact1: '45354554',
      User: 'Celica',
      Login: 'text1',
    },
  ];

  constructor(
    private fb: FormBuilder,
    private translate: TranslateService,
    private service: BalanceCommunicationService,
    private service_: ApiUserEntryService,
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
      person_no: [null], //number
      aName: [null], //text
      eName: [null], //text
      login: [null], //number
      contact1: [null], //number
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

  nextOrSubmitForm() {
    let finalValue: UserEntry;
    const finalGAZTValue = this.beginingForm.value;
    finalValue = {
      ...finalGAZTValue,
    };
    if (finalValue.personNo) {
      this.updateUserEntry_(finalValue, true);
    } else {
      this.saveUserEntry(finalValue, true);
    }
  }

  saveUserEntry(value: UserEntry, toNavigate: boolean = false) {
    this.service_.createUserEntry(value).then((res) => {
      if (toNavigate) {
        // this.getTotalCount();
        // this.navigateToURL(res.lastId);
        value.personNo = res.lastId;
        // this.patchDataToForm(value);
      }
    });
  }

  updateUserEntry_(value: UserEntry, toNavigate: boolean = false) {
    this.service_.updateUserEntry(value).then((res) => {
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
}
