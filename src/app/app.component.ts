import { Component } from '@angular/core';
import { LoadingController, Platform } from '@ionic/angular';
import { DatabaseService } from './services/database.service';
import { SQLiteService } from './services/sqlite.service';
import { TranslateService } from '@ngx-translate/core'; // add this
// import { SplashScreen } from '@ionic-native/splash-screen/ngx';
// import { StatusBar } from '@ionic-native/status-bar/ngx';
import "reflect-metadata"
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  public isWeb: boolean = false;
  isRightAligned: boolean;

  public appPages = [
    { title: 'list1', url: '/home' },
    { title: 'list2', url: '/sale-invoice' },
    // { title: 'list3', url: '/sale' },
    { title: 'list3', url: 'product' },
    { title: 'list4', url: 'company' },
    { title: 'list5', url: 'client-vendor-begining-balance' },
    { title: 'list6', url: 'client-vendor' },
    { title: 'list7', url: 'purchase-invoice' },
    { title: 'list8', url: 'person-user-entry' },
    { title: 'list9', url: 'building-store' },
  ];

  constructor(
    private platform: Platform,
    private sqlite: SQLiteService,
    // private splashScreen: SplashScreen,
    // private statusBar: StatusBar,
    private translate: TranslateService
  ) {
    this.initializeApp();
    this.translate.use('en');
  }

  switchLanguage(language: any) {
    if (language.value) {
      this.translate.use('en');
      this.isRightAligned = false;
    } else {
      this.translate.use('ar');
      this.isRightAligned = true;
    }
  }

  async initializeApp() {
    this.platform.ready().then(async () => {
      this.translate.setDefaultLang('en');

      // this.ormService.sqliteConsistent
      // this.ormService
      // const loading = await this.loadingCtrl.create();
      // await loading.present();
      // this.databaseService.init();
      // this.databaseService.dbReady.subscribe(isReady => {
      //   if (isReady) {
      //     loading.dismiss();
      //     // this.statusBar.styleDefault();
      //     // this.splashScreen.hide();
      //   }
      // });
    });
  }
}
