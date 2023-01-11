import { Injectable } from '@angular/core';
import { DBSQLiteValues, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { DbService } from 'src/app/services/db.service';
import { ProductData } from '../model/product.interface';

@Injectable()
export class ProductDataManupilationService {

  constructor(private _databaseService: DbService) { }

  async createProduct(product: ProductData) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "insert into product (serialNo,lblBarCodeSearch,  aName, eName, unitNo_defaultSell, barcodeFormat,barCode,taxPurchaseAmount,taxPurchasePercent,taxPercent,discount,discount_Percentage,sellPrice1,sellPrice2,sellPrice3,sellPrice4,tax_isUseSeparateFieldsForTax) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
      let values: Array<any> = [product.serialNo, product.lblBarCodeSearch, product.aName, product.eName, product.unitNo_defaultSell, product.barcodeFormat, product.barCode, product.taxPurchaseAmount, product.taxPurchasePercent, product.taxPercent, product.discount, product.discount_Percentage, product.sellPrice1, product.sellPrice2, product.sellPrice3, product.sellPrice4, product.tax_isUseSeparateFieldsForTax];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.lastId > 0) {
        return ret.changes as ProductData;
      }
      throw Error('create product failed');
    });
  }

  updateProduct(product: ProductData) {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "update product set serialNo = ?, lblBarCodeSearch = ?, aName = ?, eName = ?, unitNo_defaultSell = ?, barcodeFormat = ?, barCode = ?,taxPurchaseAmount = ?,taxPurchasePercent = ?,taxPercent = ?, discount = ?, discount_Percentage = ?, tax_isUseSeparateFieldsForTax = ? , sellPrice1 = ?, sellPrice2 = ?, sellPrice3 = ?, sellPrice4 = ? where itemNo = ?";
      let values: Array<any> = [product.serialNo, product.lblBarCodeSearch, product.aName, product.eName, product.unitNo_defaultSell, product.barcodeFormat, product.barCode, product.taxPurchaseAmount, product.taxPurchasePercent, product.taxPercent, product.discount, product.discount_Percentage, product.tax_isUseSeparateFieldsForTax, product.sellPrice1, product.sellPrice2, product.sellPrice3, product.sellPrice4, product.itemNo];
      let ret: any = await db.run(sqlcmd, values);
      if (ret.changes.changes > 0) {
        return await this.getProductById(product.itemNo);
      }
      throw Error('update product failed');
    });
  }

  getProducts() {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      var products: DBSQLiteValues = await db.query("select * from product");
      console.log('products', products)
      return products.values as ProductData[];
    });
  }

  async deleteProductById(id: number): Promise<void> {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      await db.query(`delete from product where itemNo = ${id};`);
    });
  }

  getProductById(id: number): Promise<ProductData> {
    return this._databaseService.executeQuery<any>(async (db: SQLiteDBConnection) => {
      let sqlcmd: string = "select * from product where itemNo = ? limit 1";
      let values: Array<any> = [id];
      let ret: any = await db.query(sqlcmd, values);
      if (ret.values.length > 0) {
        return ret.values[0] as ProductData;
      }
      throw Error('get product by id failed');
    });
  }

}
