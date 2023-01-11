import { Injectable } from '@angular/core';
import { DBSQLiteValues, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { DbService } from 'src/app/services/db.service';
import { CompanyForm } from '../models/company.model';

@Injectable({
  providedIn: 'root'
})
export class CompanyAPIService {

  constructor(private _databaseService: DbService) { }

  async createCompany(company: CompanyForm) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "insert into company (companyNo,  aName, eName, telephone1, address,dateOfEstablishment,telephone2,officialEName,officialAName,eLocation,aLocation,isIncludeBranchName,isShowHeaderInfoInReports,purpose,note,appartmentNum,street_Eng,street_Arb,district_Eng,district_Arabic,city_Eng,city_Arb,country_Eng,country_Arb,POBoxAdditionalNum,POBox,secondBusinessID,secondBusinessIDType,companyIconLocation,companyIconLocationA4,isDifferentLogoForA4 ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
      let values: Array<any> = [company.companyNo, company.aName, company.eName, company.telephone1, company.address, company.dateOfEstablishment, company.telephone2, company.officialEName, company.officialAName, company.eLocation, company.aLocation, company.isIncludeBranchName, company.isShowHeaderInfoInReports, company.purpose, company.note, company.appartmentNum, company.street_Eng, company.street_Arb, company.district_Eng, company.district_Arabic, company.city_Eng, company.city_Arb, company.country_Eng, company.country_Arb, company.POBoxAdditionalNum, company.POBox, company.secondBusinessID, company.secondBusinessIDType, company.companyIconLocation, company.companyIconLocationA4, company.isDifferentLogoForA4 ];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.lastId > 0) {
        return ret.changes as CompanyForm;
      }
      throw Error('create company failed');
    });
  }

  updateCompany(company: CompanyForm) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "update company set  companyNo = ?, aName = ?, eName = ?, telephone1 = ?, address = ?, dateOfEstablishment = ?,telephone2 = ?,officialEName = ?,officialAName = ?, eLocation = ?, aLocation = ?, isIncludeBranchName = ?, isShowHeaderInfoInReports = ?,purpose = ?,note = ?,appartmentNum = ?,street_Eng = ?,street_Arb = ?,district_Eng = ?,district_Arabic = ?,city_Eng = ?,city_Arb = ?,country_Eng = ?,country_Arb = ?,POBoxAdditionalNum = ?,POBox = ?,secondBusinessID = ?,secondBusinessIDType = ?,companyIconLocation = ?,companyIconLocationA4 = ?,isDifferentLogoForA4 = ? where businessRegistrationNo = ?";
      let values: Array<any> = [company.companyNo, company.aName, company.eName, company.telephone1, company.address, company.dateOfEstablishment, company.telephone2, company.officialEName, company.officialAName, company.eLocation, company.aLocation, company.isIncludeBranchName, company.isShowHeaderInfoInReports, company.purpose, company.note, company.appartmentNum, company.street_Eng, company.street_Arb, company.district_Eng, company.district_Arabic, company.city_Eng, company.city_Arb, company.country_Eng, company.country_Arb, company.POBoxAdditionalNum, company.POBox, company.secondBusinessID, company.secondBusinessIDType, company.companyIconLocation, company.companyIconLocationA4, company.isDifferentLogoForA4, company.businessRegistrationNo];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.changes > 0) {
        return await this.getcompanyById(company.businessRegistrationNo);
      }
      throw Error('update company failed');
    });
  }

  getcompanyById(id: number): Promise<CompanyForm> {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "select * from company where businessRegistrationNo = ? limit 1";
      let values: Array<any> = [id];
      let ret: any = await db.query(sqlcmd, values);
      if (ret.values.length > 0) {
        console.log(ret.values[0])
        return ret.values[0] as CompanyForm;
      }
      throw Error('get product by id failed');
    });
  }

  getCompanys() {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      var company: DBSQLiteValues = await db.query("select * from company");
      return company.values as CompanyForm[];
    });
  }
}
