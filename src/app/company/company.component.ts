import { Component, OnInit } from '@angular/core';
import { CompanyForm } from './models/company.model';
import { CompanyAPIService } from './services/company-api.service';

@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.scss'],
})
export class CompanyComponent implements OnInit {

  title: string = 'Company';
  companyFormDetails: CompanyForm;

  constructor(private companyService: CompanyAPIService) { }

  ngOnInit() {
    this.checkDetials();
  }

  saveCompanyDetails(companyDetails: CompanyForm) {
    companyDetails.dateOfEstablishment = companyDetails.dateOfEstablishment.toString();
    if (companyDetails.businessRegistrationNo) {
      this.companyService.updateCompany(companyDetails).then((res)=>{
        this.checkDetials();
      });
    } else {
      this.companyService.createCompany(companyDetails).then((res)=>{
        this.checkDetials();
      });
    }
  }

  checkDetials() {
    this.companyService.getCompanys().then((x: CompanyForm[]) => {
      if (x.length) {
        this.companyService.getcompanyById(x[0].businessRegistrationNo).then(x1 => {
          this.companyFormDetails = x1
        });
      }
    });
  }
}
