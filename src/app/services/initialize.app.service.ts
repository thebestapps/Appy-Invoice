
import { SQLiteService } from './sqlite.service';

import { Injectable } from '@angular/core';
import { MigrationService } from './migration.service';
@Injectable()
export class InitializeAppService {

  constructor(
    private sqliteService: SQLiteService,private migrationService:MigrationService) { }

  async initializeApp() {
    await this.sqliteService.initializePlugin().then(async (ret) => {
      console.log('Initialization',ret)
      try {
        //execute startup queries
        await this.migrationService.migrate();

      } catch (error) {
        throw Error(`initializeAppError: ${error}`);
      }

    });
  }

  

}
