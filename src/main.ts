import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
import { defineCustomElements as jeepSqlite } from 'jeep-sqlite/loader';
import { Capacitor } from '@capacitor/core';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';
import { DataSource } from 'typeorm';

if (environment.production) {
  enableProdMode();
}

jeepSqlite(window);

window.addEventListener('DOMContentLoaded', async () => {
  const platform = Capacitor.getPlatform();
  console.log(CapacitorSQLite)
  const sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  try {
    if (platform === "web") {
      console.log('in index.ts')
      const jeepEl = document.createElement("jeep-sqlite");
      document.body.appendChild(jeepEl);
      await customElements.whenDefined('jeep-sqlite');
      console.log('in index.ts after customElements')
      await sqlite.initWebStore();
      console.log('after sqlite.initWebStore()');
    }
    const AppDataSource = new DataSource({
      type: 'capacitor',
      driver: sqlite, // pass the connection wrapper here
      database: 'product',// database name without the `.db` suffix
      entities: []
    });
    await sqlite.checkConnectionsConsistency();
    
    platformBrowserDynamic().bootstrapModule(AppModule)
      .catch(err => console.log(err));
  } catch (err) {
    console.log(`Error: ${err}`);
    throw new Error(`Error: ${err}`)
  }

});