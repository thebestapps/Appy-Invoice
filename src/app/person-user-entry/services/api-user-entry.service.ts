import { Injectable } from '@angular/core';
import {
  DBSQLiteValues,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';
import { DbService } from 'src/app/services/db.service';
import { UserEntry } from '../models/user-entry.model';

@Injectable()
export class ApiUserEntryService {
  constructor(private _databaseService: DbService) {}

  async createUserEntry(userEntry: UserEntry) {
    //clientVendorNo
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'insert into qryPersonUserEntry ( codeName ,eName ,aName  ) values(?, ?, ?)';
        let values: Array<any> = [
          'codeName',
          // userEntry.userNumber,
          userEntry.eName,
          userEntry.aName,
          // userEntry.login,
          // userEntry.contact1,
        ];

        let ret: any = await db.run(sqlcmd, values);
        console.log('ret----', ret);

        if (ret.changes.lastId > 0) {
          return ret.changes as UserEntry;
        }
        throw Error('create userEntry failed');
      }
    );
  }

  getClientVendor() {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var userEntry: DBSQLiteValues = await db.query(
          'select * from qryPersonUserEntry'
        );
        console.log(userEntry.values);
        return userEntry.values as UserEntry[];
      }
    );
  }

  getTotalCount() {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        var userEntry: DBSQLiteValues = await db.query(
          'select count(*) from qryPersonUserEntry'
        );
        return userEntry.values as any;
      }
    );
  }

  updateUserEntry(userEntry: UserEntry) {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'update qryPersonUserEntry set userNumber = ?,personNo = ?,eName = ?,aName = ?,login = ?,contact1 = ? where personNo = ?';
        let values: Array<any> = [
          userEntry.userNumber,
          userEntry.personNo,
          userEntry.eName,
          userEntry.aName,
          userEntry.login,
          userEntry.contact1,
        ];
        let ret: any = await db.run(sqlcmd, values);
        if (ret.changes.changes > 0) {
          return await this.getClientVendorByID(userEntry.personNo);
        }
        throw Error('update qryPersonUserEntry failed');
      }
    );
  }

  getClientVendorByID(id: number): Promise<UserEntry> {
    return this._databaseService.executeQuery<any>(
      async (db: SQLiteDBConnection) => {
        let sqlcmd: string =
          'select * from qryPersonUserEntry where personNo = ? limit 1';
        let values: Array<any> = [id];
        let ret: any = await db.query(sqlcmd, values);
        if (ret.values.length > 0) {
          return ret.values[0] as UserEntry;
        }
        throw Error('get qryPersonUserEntry by id failed');
      }
    );
  }
}
