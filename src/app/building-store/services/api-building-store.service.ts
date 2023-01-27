import { Injectable } from '@angular/core';
import {
  DBSQLiteValues,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';
import { DbService } from 'src/app/services/db.service';
import { BuildingStore } from '../models/building-store.model';

@Injectable()
export class ApiBuildingStoreService {
  constructor(private _databaseService: DbService) {}

  async createBuildingStore(building: BuildingStore) {
    console.log('building-----------', building);
    //clientVendorNo
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'insert into building ( userNumber , buildingNo ,eName ,aName ,eDescription ,aDescription , fileNo , note, address  ) values(?, ?, ?, ?, ?, ?, ?, ?, ?)';
        let values: Array<any> = [
          building.userNumber,
          16.5,
          building.eName,
          building.aName,
          building.eDescription,
          building.aDescription,
          16.6,
          building.note,
          building.address,
        ];

        console.log(values)

        let ret: any = await db.run(sqlcmd, values);
        console.log('ret----', ret);

        if (ret.changes.lastId > 0) {
          return ret.changes as BuildingStore;
        }
        throw Error('create building failed');
      }
    );
  }

  getClientVendor() {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var building: DBSQLiteValues = await db.query('select * from building');
        console.log(building.values);
        return building.values as BuildingStore[];
      }
    );
  }

  getTotalCount() {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var building: DBSQLiteValues = await db.query(
          'select count(*) from building'
        );
        return building.values as any;
      }
    );
  }

  updateClientVendorBalance(building: BuildingStore) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'update building set userNumber = ?,eName = ?,aName = ?,eDescription = ?,aDescription = ?,fileNo = ?,note = ?,address = ? where buildingNo = ?';
        let values: Array<any> = [
          building.userNumber,
          building.buildingNo,
          building.eName,
          building.aName,
          building.eDescription,
          building.aDescription,
          building.fileNo,
          building.note,
          building.address,
        ];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getClientVendorByID(building.buildingNo);
        }
        throw Error('update building failed');
      }
    );
  }

  getClientVendorByID(id: number): Promise<BuildingStore> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'select * from building where buildingNo = ? limit 1';
        let values: Array<any> = [id];
        let ret: any = await db.query(sqlcmd, values);
        if (ret.values.length > 0) {
          return ret.values[0] as BuildingStore;
        }
        throw Error('get building by id failed');
      }
    );
  }
}
