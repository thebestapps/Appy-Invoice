import { Injectable } from '@angular/core';
import { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { ProductData } from 'src/app/product/model/product.interface';
import { DbService } from 'src/app/services/db.service';
import { InvoiceList, PurchaseInvoice } from '../models/purchase-invoice.model';

@Injectable({
  providedIn: 'root'
})
export class InvoiceManupilationService {

  constructor(private _databaseService: DbService) { }

  // Invoice Buy services

  async createPurchaseInvoice(purchaseInvoice: PurchaseInvoice) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "insert into InvoiceBuy ( userNumber, buildingNo, dateG, clientVendorNo, note) values (?, ?, ?, ?, ?)";
      let values: Array<any> = [purchaseInvoice.userNumber, purchaseInvoice.buildingNo, purchaseInvoice.dateG, purchaseInvoice.clientVendorNo, purchaseInvoice.note];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.lastId > 0) {
        return ret.changes as PurchaseInvoice;
      }
      throw Error('create Purchase Invoices failed');
    });
  }

  updatePurchaseInvoice(purchaseInvoice: PurchaseInvoice) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "update InvoiceBuy set  userNumber= ?, buildingNo= ?,dateG= ?,  clientVendorNo= ?, note = ? ,invoiceNo= ?";
      let values: Array<any> = [purchaseInvoice.userNumber, purchaseInvoice.buildingNo, purchaseInvoice.dateG, purchaseInvoice.clientVendorNo, purchaseInvoice.note, purchaseInvoice.invoiceNo];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.changes > 0) {
        return await this.getPurchaseInvoice(purchaseInvoice.invoiceNo);
      }
      throw Error('update Purchase Invoices failed');
    });
  }

  getPurchaseInvoice(id: number): Promise<PurchaseInvoice> {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "select * from InvoiceBuy where invoiceNo = ? limit 1";
      let values: Array<any> = [id];
      let ret: any = await db.query(sqlcmd, values);
      if (ret.values.length > 0) {
        console.log(ret.values[0])
        return ret.values[0] as PurchaseInvoice;
      }
      throw Error('get Purchase Invoice by id failed');
    });
  }

  async deletePurchaseInvoiceById(id: number): Promise<void> {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      await db.query(`delete from InvoiceBuy where invoiceNo = ${id};`);
    });
  }

  // Invoice Buy Unit services

  async createInvoiceBuyDetails(purchaseInvoice: InvoiceList) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "insert into InvoiceBuyUnit (invoiceNo, aName, eName, unitNo, quantity, price, discount,taxRate1_total, taxRate1_Percentage, totalPlusTax, total)values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
      let values: Array<any> = [purchaseInvoice.invoiceNo, purchaseInvoice.aName, purchaseInvoice.eName, purchaseInvoice.unitNo, purchaseInvoice.quantity, purchaseInvoice.price, purchaseInvoice.discount, purchaseInvoice.taxRate1_total, purchaseInvoice.taxRate1_Percentage, purchaseInvoice.totalPlusTax, purchaseInvoice.total
      ];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.lastId > 0) {
        return ret.changes as InvoiceList;
      }
      throw Error('create Purchase Invoices failed');
    });
  }

  getProductByItem(value: string): Promise<ProductData> {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "select * from product where itemNo = ? limit 1";
      let values: Array<any> = [value];
      let ret: any = await db.query(sqlcmd, values);
      if (ret.values.length > 0) {
        return ret.values[0] as ProductData;
      }
      throw Error(`get product by ${value} failed`);
    });
  }

}
