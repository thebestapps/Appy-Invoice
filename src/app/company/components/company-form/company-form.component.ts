import { ChangeDetectorRef, Component, EventEmitter, HostBinding, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CompanyForm } from '../../models/company.model';

@Component({
  selector: 'app-company-form',
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.scss'],

})
export class CompanyFormComponent implements OnInit {

  @HostBinding('class') classes = 'd-flex flex-column h-100 overflow-hidden';

  @Input() set companyDetails(value: CompanyForm) {
    if (value) {
      this.companyForm.patchValue({
        generalOne: {
          businessRegistrationNo: value.businessRegistrationNo,
          companyNo: value.companyNo,
          aName: value.aName,
          eName: value.eName,
          telephone1: value.telephone1,
          dateOfEstablishment: new Date(value.dateOfEstablishment),
          address: value.address,
        },
        generalTwo: {
          telephone2: value.telephone2,
          officialEName: value.officialEName,
          officialAName: value.officialAName,
          eLocation: value.eLocation,
          aLocation: value.aLocation,
          isIncludeBranchName: value.isIncludeBranchName,
          isShowHeaderInfoInReports: value.isShowHeaderInfoInReports,
          purpose: value.purpose,
          note: value.note
        },
        gaztInformation: {
          appartmentNum: value.appartmentNum,
          street_Eng: value.street_Eng,
          street_Arb: value.street_Arb,
          district_Eng: value.district_Eng,
          district_Arabic: value.district_Arabic,
          city_Eng: value.city_Eng,
          city_Arb: value.city_Arb,
          country_Eng: value.country_Eng,
          country_Arb: value.country_Arb,
          POBoxAdditionalNum: value.POBoxAdditionalNum,
          POBox: value.POBox,
          secondBusinessID: value.secondBusinessID,
          secondBusinessIDType: value.secondBusinessIDType,
          companyIconLocation: value.companyIconLocation,
          companyIconLocationA4: value.companyIconLocationA4,
          isDifferentLogoForA4: value.isDifferentLogoForA4
        }
      });
    }
    this.details = value;
  };
  get companyDetails(): CompanyForm {
    return this.details;
  }

  @Output() companyFormDetails: EventEmitter<CompanyForm> = new EventEmitter<CompanyForm>();

  companyForm: FormGroup;
  details: CompanyForm;
  selectedTabIndex: number;
  initialFormValues: any = {};

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.companyForm = this.buildForm();
  }

  buildForm() {
    return this.fb.group({
      generalOne: [],
      generalTwo: [],
      gaztInformation: []
    });
  }

  previousTab(index: number) {
    if (index !== 0) {
      --this.selectedTabIndex;
    }
  }

  getGeneralOneValue(generalValue: any) {
    this.initialFormValues.generalOne = generalValue;
  }

  getGeneralTwoValue(generalValue: any) {
    this.initialFormValues.generalTwo = generalValue;
  }

  getGeneralGAZTInfoValue(generalValue: any) {
    this.initialFormValues.gaztInformation = generalValue;
  }

  nextOrSubmitForm(index: number) {
    if (index !== 2) {
      ++this.selectedTabIndex;
    }
    const finalGeneralOneValue = this.companyForm.value.generalOne ?? this.initialFormValues.generalOne;
    const finalGeneralTwoValue = this.companyForm.value.generalTwo ?? this.initialFormValues.generalTwo;
    const finalGAZTInfoValue = this.companyForm.value.gaztInformation ?? this.initialFormValues.gaztInformation;
    let finalValue: CompanyForm = { ...finalGeneralOneValue, ...finalGeneralTwoValue, ...finalGAZTInfoValue };
    finalValue.businessRegistrationNo = finalValue.businessRegistrationNo ?? this.details?.businessRegistrationNo
    this.companyFormDetails.emit(finalValue);
  }

}
