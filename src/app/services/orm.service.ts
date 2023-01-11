import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';
import { DataSource } from 'typeorm';

@Injectable({
  providedIn: 'root'
})
/**
 * TODO:- Refactor :@Jay_Patel
 */
export class OrmService {

  sqliteConsistent: any;

  constructor() {
    this.sqliteConsistent = CapacitorSQLite.checkConnectionsConsistency({
      dbNames: []
    }).catch((e) => {
      console.log(e);
      return {}
    });

    // create a SQLite Connection Wrapper
    const sqliteConnection = new SQLiteConnection(CapacitorSQLite);
    // copy preloaded dbs (optional, not TypeORM related):
    // the preloaded dbs must have the `YOUR_DB_NAME.db` format (i.e. including 
    // the `.db` suffix, NOT including the internal `SQLITE` suffix from the plugin)
    sqliteConnection.copyFromAssets();

    const AppDataSource = new DataSource({
      type: 'capacitor',
      driver: sqliteConnection, // pass the connection wrapper here
      database: 'product' // database name without the `.db` suffix
    });

    AppDataSource.initialize()
      .then(() => {
        console.log("Data Source has been initialized!")
      })
      .catch((err) => {
        console.error("Error during Data Source initialization", err)
      });
  }

  initializeAPP(){

  }
}
