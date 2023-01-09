import { Injectable } from '@angular/core';
import { Plugins } from '@capacitor/core';
import '@capacitor-community/sqlite';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, from, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

import { JsonSQLite } from '@capacitor-community/sqlite';
const { CapacitorSQLite, Device, Storage } = Plugins;

const DB_SETUP_KEY = 'first_db_setup';
const DB_NAME_KEY = 'db_name';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  dbReady = new BehaviorSubject(false);
  dbName = '';
  dbScript: any =
    {
      "database": "product-db",
      "version": 1,
      "encrypted": false,
      "mode": "full",
      "tables": [
        {
          "name": "invoiceSellB",
          "schema": [
            { "column": "invoiceNo", "value": "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL" },
            { "column": "clientVendorNo", "value": "TEXT NOT NULL" },
            { "column": "aName", "value": "TEXT NOT NULL" },
            { "column": "eName", "value": "TEXT" },
            { "column": "dateG", "value": "TEXT NOT NULL" },
            { "column": "storeNo", "value": "INTEGER" },
            { "column": "isDeleted", "value": "BOOLEAN DEFAULT 1 CHECK (sql_deleted IN (0, 1))" },
            { "column": "note", "value": "TEXT" },
            { "column": "subTotal", "value": "TEXT" },
            { "column": "subTotalDiscount", "value": "TEXT" },
            { "column": "subNetTotal", "value": "TEXT" },
            { "column": "subNetTotalPlusTax", "value": "TEXT" },
            { "column": "subCount", "value": "INTEGER" },
            { "column": "subQuantity", "value": "INTEGER" },
            { "column": "amountPayed01", "value": "TEXT" },
            { "column": "amountPayed02", "value": "TEXT" },
            { "column": "amountPayed03", "value": "TEXT" },
            { "column": "amountLeft", "value": "TEXT" },
            { "column": "amountCalculatedPayed", "value": "TEXT" },
            { "column": "taxRate1_Percentage", "value": "TEXT" },
            { "column": "taxRate1_Total", "value": "TEXT" },
            { "column": "invoiceVATID", "value": "TEXT" },
            { "column": "VATTypeNo", "value": "TEXT" },
            { "column": "userNumber", "value": "TEXT" },
          ],
          "values": [
            [1, "3", "Product","Product Arabic","10-10-2022",4,0,"Test NOte","50 subT" ,"10 subTotalDiscount","40 subNetTotal", " 45 subNetTotalPlusTax" ,5,5,
            null,null,null,null,"45 amountCalculatedPayed","taxRate1_Percentage","taxRate1_Total","invoiceVATID","VATTypeNo", 1],
            [2, "3", "Product1","Product Arabic2","10-10-2022",4,0,"Test NOte","50 subT" ,"10 subTotalDiscount","40 subNetTotal", " 45 subNetTotalPlusTax" ,5,5,
            null,null,null,null,"45 amountCalculatedPayed","taxRate1_Percentage","taxRate1_Total","invoiceVATID","VATTypeNo", 1]
          
          ]
        },
        {
          "name": "products",
          "schema": [
            { "column": "id", "value": "INTEGER PRIMARY KEY NOT NULL" },
            { "column": "name", "value": "TEXT NOT NULL" },
            { "column": "currency", "value": "TEXT" },
            { "column": "value", "value": "INTEGER" },
            { "column": "vendorid", "value": "INTEGER" },
            { "column": "last_modified", "value": "INTEGER DEFAULT (strftime('%s', 'now'))" },
            {
              "foreignkey": "vendorid",
              "value": "REFERENCES vendors(id)"
            }
          ],
          "values": [
            [1, "Devdactic Fan Hat", "EUR", 9, 1, 1604396241],
            [2, "Ionic Academy Membership", "USD", 25, 2, 1604296241],
            [3, "Ionic Sticker Swag", "USD", 4, 3, 1594196241],
            [4, "Practical Ionic Book", "USD", 79, 1, 1603396241]
          ]
        },
        {
          "name": "invoiceSellBUnit",
          "schema": [
            { "column": "invoiceNo", "value": "INTEGER NOT NULL" },
            { "column": "buildingNo", "value": "TEXT NOT NULL" },
            { "column": "aName", "value": "TEXT NOT NULL" },
            { "column": "eName", "value": "TEXT" },
            { "column": "itemNo", "value": "TEXT NOT NULL" },
            { "column": "unitNo", "value": "INTEGER" },
            { "column": "quantity", "value": "INTEGER" },
            { "column": "price", "value": "TEXT" },
            { "column": "items", "value": "TEXT" },
            { "column": "discount", "value": "TEXT" },
            { "column": "discountPercent", "value": "TEXT" },
            { "column": "discountTotal", "value": "TEXT" },
            { "column": "total", "value": "INTEGER" },
            { "column": "totalPlusTax", "value": "INTEGER" },
            { "column": "barCode", "value": "TEXT" },
            { "column": "taxRate1_Percentage", "value": "TEXT" },
            { "column": "itemDepartmentNo", "value": "TEXT" },
            { "column": "itemModel", "value": "TEXT" },
           
          ],
          "values": [
            [1, "3", "Product","Product Arabic","10-10-2022",4,0,"Test NOte","50 subT" ,"10 subTotalDiscount","40 subNetTotal", " 45 subNetTotalPlusTax" ,5,5,
            null,null,null,null],
            [2, "3", "Product1","Product Arabic2","10-10-2022",4,0,"Test NOte","50 subT" ,"10 subTotalDiscount","40 subNetTotal", " 45 subNetTotalPlusTax" ,5,5,
            null,null,null,null]
          
          ]
        },

      ]
    }

  constructor(private http: HttpClient, private alertCtrl: AlertController) { }

  async init(): Promise<void> {
    const info = await Device['getInfo']();

    if (info.platform === 'android') {
      try {
        const sqlite = CapacitorSQLite as any;
        await sqlite.requestPermissions();
        this.setupDatabase();
      } catch (e) {
        const alert = await this.alertCtrl.create({
          header: 'No DB access',
          message: "This app can't work without Database access.",
          buttons: ['OK']
        });
        await alert.present();
      }
    } else {
      this.setupDatabase();
    }
  }

  private async setupDatabase() {
    const dbSetupDone = await Storage['get']({ key: DB_SETUP_KEY });

    if (!dbSetupDone.value) {
      this.downloadDatabase();
    } else {
      this.dbName = (await Storage['get']({ key: DB_NAME_KEY })).value;
      await CapacitorSQLite['open']({ database: this.dbName });
      this.dbReady.next(true);
    }
  }

  // Potentially build this out to an update logic:
  // Sync your data on every app start and update the device DB
  private downloadDatabase(update = false) {
    this.http.get('https://devdactic.fra1.digitaloceanspaces.com/tutorial/db.json').subscribe(async (jsonExport: any) => {
      const jsonstring = JSON.stringify(jsonExport);
      const isValid = await CapacitorSQLite['isJsonValid']({ jsonstring });

      if (isValid.result) {
        this.dbName = jsonExport.database;
        await Storage['set']({ key: DB_NAME_KEY, value: this.dbName });
        await CapacitorSQLite['importFromJson']({ jsonstring });
        await Storage['set']({ key: DB_SETUP_KEY, value: '1' });

        // Your potential logic to detect offline changes later
        if (!update) {
          await CapacitorSQLite['createSyncTable']();
        } else {
          await CapacitorSQLite['setSyncDate']({ syncdate: '' + new Date().getTime() })
        }
        this.dbReady.next(true);
      }
    });
  }
  getInvoiceList() {
    return this.dbReady.pipe(
      switchMap(isReady => {
        if (!isReady) {
          return of({ values: [] });
        } else {
          const statement = 'SELECT * FROM products;';
          return from(CapacitorSQLite['query']({ statement, values: [] }));
        }
      })
    )
  }

  async getInvoiceById(id: any) {
    const statement = `SELECT * FROM products LEFT JOIN vendors ON vendors.id=products.vendorid WHERE products.id=${id} ;`;
    return (await CapacitorSQLite['query']({ statement, values: [] })).values[0];
  }

  getDatabaseExport(mode: any) {
    return CapacitorSQLite['exportToJson']({ jsonexportmode: mode });
  }

  addDummyInvoice(name: any) {
    const randomValue = Math.floor(Math.random() * 100) + 1;
    const randomVendor = Math.floor(Math.random() * 3) + 1
    const statement = `INSERT INTO products (name, currency, value, vendorid) VALUES ('${name}','EUR', ${randomValue}, ${randomVendor});`;
    return CapacitorSQLite['execute']({ statements: statement });
  }

  deleteInvoice(invoiceId: any) {
    const statement = `DELETE FROM products WHERE id = ${invoiceId};`;
    return CapacitorSQLite['execute']({ statements: statement });
  }

  // For testing only..
  async deleteDatabase() {
    const dbName = await Storage['get']({ key: DB_NAME_KEY });
    await Storage['set']({ key: DB_SETUP_KEY, value: null });
    return CapacitorSQLite['deleteDatabase']({ database: dbName.value });
  }
}