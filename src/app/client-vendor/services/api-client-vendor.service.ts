import { Injectable } from '@angular/core';
import {
  DBSQLiteValues,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';
import { DbService } from 'src/app/services/db.service';
import { ClientVendor } from '../models/client-vendor.model';

@Injectable()
export class ApiClientVendorService {
  constructor(private _databaseService: DbService) {}

  async createClientVendor(clientVendor: ClientVendor) {
    //clientVendorNo
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'insert into clientVendor ( typeOfClientOrVendor ,userNumber ,eName ,aName ,eDescription ,aDescription ,VATID ,mainContract1 ,mainContract2 ,mainContract3 ,mainContract4 ,accountNo ,IDCard ,address ,warnMaxBalance ,warnMinBalance ,maxBalanceAllowed ,minBalanceAllowed ,note ,discountPercentage ,appartmentNum ,street_Eng ,street_Arb ,district_Eng ,district_Arabic ,city_Eng ,city_Arb ,country_Eng ,country_Arb ,POBoxAdditionalNum ,POBox ,secondBusinessID ,secondBusinessIDType ) values(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
        let values: Array<any> = [
          clientVendor.typeOfClientOrVendor,
          clientVendor.userNumber,
          clientVendor.eName,
          clientVendor.aName,
          clientVendor.eDescription,
          clientVendor.aDescription,
          clientVendor.VATID,
          clientVendor.mainContract1,
          clientVendor.mainContract2,
          clientVendor.mainContract3,
          clientVendor.mainContract4,
          clientVendor.accountNo,
          clientVendor.IDCard,
          clientVendor.address,
          clientVendor.warnMaxBalance,
          clientVendor.warnMinBalance,
          clientVendor.maxBalanceAllowed,
          clientVendor.minBalanceAllowed,
          clientVendor.note,
          clientVendor.discountPercentage,
          clientVendor.appartmentNum,
          clientVendor.street_Eng,
          clientVendor.street_Arb,
          clientVendor.district_Eng,
          clientVendor.district_Arabic,
          clientVendor.city_Eng,
          clientVendor.city_Arb,
          clientVendor.country_Eng,
          clientVendor.country_Arb,
          clientVendor.POBoxAdditionalNum,
          clientVendor.POBox,
          clientVendor.secondBusinessID,
          clientVendor.secondBusinessIDType,
        ];
        console.log('value',values);

        let ret: any = await db.run(sqlcmd, values);
        console.log('ret', ret);

        if (ret.changes.lastId > 0) {
          return ret.changes as ClientVendor;
        }
        throw Error('create Client/Vendor failed');
      }
    );
  }

  getClientVendor() {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var clientVendor: DBSQLiteValues = await db.query(
          'select * from clientVendor'
        );
        console.log(clientVendor.values);
        return clientVendor.values as ClientVendor[];
      }
    );
  }

  getTotalCount() {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var clientVendor: DBSQLiteValues = await db.query(
          'select count(*) from clientVendor'
        );
        return clientVendor.values as any;
      }
    );
  }

  updateClientVendorBalance(clientVendor: ClientVendor) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'update clientVendor set typeOfClientOrVendor = ?,userNumber = ?,eName = ?,aName = ?,eDescription = ?,aDescription = ?,VATID = ?,mainContract1 = ?,mainContract2 = ?,mainContract3 = ?,mainContract4 = ?,accountNo = ?,IDCard = ?,address = ?,warnMaxBalance = ?,warnMinBalance = ?,maxBalanceAllowed = ?,minBalanceAllowed = ?,note = ?,discountPercentage = ?,appartmentNum = ?,street_Eng = ?,street_Arb = ?,district_Eng = ?,district_Arabic = ?,city_Eng = ?,city_Arb = ?,country_Eng = ?,country_Arb = ?,POBoxAdditionalNum = ?,POBox = ?,secondBusinessID = ?,secondBusinessIDType= ? where clientVendorNo = ?';
        let values: Array<any> = [
          clientVendor.typeOfClientOrVendor,
          clientVendor.userNumber,
          clientVendor.eName,
          clientVendor.aName,
          clientVendor.eDescription,
          clientVendor.aDescription,
          clientVendor.VATID,
          clientVendor.mainContract1,
          clientVendor.mainContract2,
          clientVendor.mainContract3,
          clientVendor.mainContract4,
          clientVendor.accountNo,
          clientVendor.IDCard,
          clientVendor.address,
          clientVendor.warnMaxBalance,
          clientVendor.warnMinBalance,
          clientVendor.maxBalanceAllowed,
          clientVendor.minBalanceAllowed,
          clientVendor.note,
          clientVendor.discountPercentage,
          clientVendor.appartmentNum,
          clientVendor.street_Eng,
          clientVendor.street_Arb,
          clientVendor.district_Eng,
          clientVendor.district_Arabic,
          clientVendor.city_Eng,
          clientVendor.city_Arb,
          clientVendor.country_Eng,
          clientVendor.country_Arb,
          clientVendor.POBoxAdditionalNum,
          clientVendor.POBox,
          clientVendor.secondBusinessID,
          clientVendor.secondBusinessIDType,
          clientVendor.clientVendorNo,
        ];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getClientVendorByID(clientVendor.clientVendorNo);
        }
        throw Error('update clientVendor failed');
      }
    );
  }

  getClientVendorByID(id: number): Promise<ClientVendor> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'select * from clientVendor where clientVendorNo = ? limit 1';
        let values: Array<any> = [id];
        let ret: any = await db.query(sqlcmd, values);
        if (ret.values.length > 0) {
          return ret.values[0] as ClientVendor;
        }
        throw Error('get clientVendor by id failed');
      }
    );
  }
}
