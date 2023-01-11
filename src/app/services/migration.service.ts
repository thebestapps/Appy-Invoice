import { Injectable } from '@angular/core';
import { CompanySchema, createSchemaClientVendor, createSchemaClientVendorBegining, createSchemaProducts, InvoiceBuySchema, InvoiceBuyUnitSchema } from '../constants/schema.constant';
import { DbService } from './db.service';
import { SQLiteService } from './sqlite.service';

@Injectable({
  providedIn: 'root'
})
export class MigrationService {

  constructor(private databaseService: DbService, private sqliteService: SQLiteService) { }

  async migrate(): Promise<any> {
    await this.createCleintVendorTable();
    await this.createInvoiceBuyUnitSchema();
    await this.createCompanyTable();
    await this.createProductsTable();
    await this.createInvoiceBuySchema();
    await this.createCleintVendorBeginingTable();
  }

  async createInvoiceBuySchema(): Promise<any> {
    await this.databaseService.executeQuery(async (db) => {
      // await db.execute(`DROP TABLE IF EXISTS InvoiceBuy;`)
      await db.execute(InvoiceBuySchema);
    });
  }

  async createInvoiceBuyUnitSchema(): Promise<any> {
    await this.databaseService.executeQuery(async (db) => {
      // await db.execute(`DROP TABLE IF EXISTS InvoiceBuyUnit;`)
      await db.execute(InvoiceBuyUnitSchema);
    });
  }

  async createCompanyTable(): Promise<any> {
    await this.databaseService.executeQuery(async (db) => {
      // await db.execute(`DROP TABLE IF EXISTS company;`)
      await db.execute(CompanySchema);
    });
  }

  async createProductsTable(): Promise<any> {
    await this.databaseService.executeQuery(async (db) => {
      // await db.execute(`DROP TABLE IF EXISTS product;`)
      await db.execute(createSchemaProducts);
    });
  }

  async createCleintVendorBeginingTable(): Promise<any> {
    await this.databaseService.executeQuery(async (db) => {
      // await db.execute(`DROP TABLE IF EXISTS clientVendorBeginingBalance;`)
      console.log((await db.getTableList()).values)
      await db.execute(createSchemaClientVendorBegining);
    });
  }

  async createCleintVendorTable(): Promise<any> {
    await this.databaseService.executeQuery(async (db) => {
      // await db.execute(`DROP TABLE IF EXISTS clientVendor;`)
      // console.log((await db.getTableList()).values)
      await db.execute(createSchemaClientVendor);
    });
  }

  async createTestTable(): Promise<void> {
    console.log(`going to create a connection`)
    const db = await this.sqliteService.createConnection('test', false, "no-encryption", 1);
    console.log(`db ${JSON.stringify(db)}`)
    await db.open();
    console.log(`after db.open`)
    let query = `
            CREATE TABLE IF NOT EXISTS test (
              id INTEGER PRIMARY KEY NOT NULL,
              name TEXT NOT NULL
            );
            `
    console.log(`query ${query}`)

    const res: any = await db.execute(query);
    console.log(`res: ${JSON.stringify(res)}`)
    await this.sqliteService.closeConnection('test');
    console.log(`after closeConnection`)
  }
}
