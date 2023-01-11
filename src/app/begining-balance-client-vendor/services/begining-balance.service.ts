import { Injectable } from '@angular/core';
import { DBSQLiteValues, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { DbService } from 'src/app/services/db.service';
import { BeginingBalance } from '../models/beginingBalance-model';

@Injectable({
  providedIn: 'root'
})
export class BeginingBalanceService {

  constructor(private _databaseService: DbService) { }

  async createProduct(beginingBalance: BeginingBalance) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "insert into clientVendorBeginingBalance (clientVendorNo,aName,  eName, dateG, credit, debit,note,paperBillNum,invoiceVATID) values (?, ?, ?, ?, ?, ?, ?, ?, ?)";
      let values: Array<any> = [beginingBalance.clientVendorNo, beginingBalance.aName, beginingBalance.eName, beginingBalance.dateG, beginingBalance.credit, beginingBalance.debit, beginingBalance.note, beginingBalance.paperBillNum, beginingBalance.invoiceVATID];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.lastId > 0) {
        return ret.changes as BeginingBalance;
      }
      throw Error('create product failed');
    });
  }

  getClientVendorBalance() {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      var clientVendorBalance: DBSQLiteValues = await db.query("select * from clientVendorBeginingBalance");
      return clientVendorBalance.values as BeginingBalance[];
    });
  }

  getTotalCount() {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      var clientVendorBalance: DBSQLiteValues = await db.query("select count(*) from clientVendorBeginingBalance");
      return clientVendorBalance.values as any;
    });
  }

  updateClientVendorBalance(beginingBalance: BeginingBalance) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "update clientVendorBeginingBalance set clientVendorNo = ?, aName = ?, eName = ?, dateG = ?, credit = ?, debit = ?, note = ?, paperBillNum = ?, invoiceVATID = ? where transactionNo = ?";
      let values: Array<any> = [beginingBalance.clientVendorNo, beginingBalance.aName, beginingBalance.eName, beginingBalance.dateG, beginingBalance.credit, beginingBalance.debit, beginingBalance.note, beginingBalance.paperBillNum, beginingBalance.invoiceVATID,beginingBalance.transactionNo];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.changes > 0) {
        return await this.getClientVendorBalanceById(beginingBalance.transactionNo);
      }
      throw Error('update clientVendorBeginingBalance failed');
    });
  }

  getClientVendorBalanceById(id: number): Promise<BeginingBalance> {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "select * from clientVendorBeginingBalance where transactionNo = ? limit 1";
      let values: Array<any> = [id];
      let ret: any = await db.query(sqlcmd, values);
      if (ret.values.length > 0) {
        return ret.values[0] as BeginingBalance;
      }
      throw Error('get clientVendorBeginingBalance by id failed');
    });
  }

  async deleteClientVendorBalanceById(id: number): Promise<void> {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      await db.query(`delete from clientVendorBeginingBalance where transactionNo = ${id};`);
    });
  }
}
