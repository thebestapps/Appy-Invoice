import { Component } from '@angular/core';
import { Platform, LoadingController } from '@ionic/angular';
import { DatabaseService } from './services/database.service';
// import { SplashScreen } from '@ionic-native/splash-screen/ngx';
// import { StatusBar } from '@ionic-native/status-bar/ngx';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  public appPages = [
    { title: 'InvoiceHeader', url: '/home' },
    { title: 'Sale Invoices', url: '/sale' },
    { title: 'Sale', url: '/sale-invoice' },


  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  constructor(
    private platform: Platform,
    // private splashScreen: SplashScreen,
    // private statusBar: StatusBar,
    private databaseService: DatabaseService,
    private loadingCtrl: LoadingController) {}

  async initializeApp() {
    this.platform.ready().then(async () => {
      const loading = await this.loadingCtrl.create();
      await loading.present();
      this.databaseService.init();
      this.databaseService.dbReady.subscribe(isReady => {
        if (isReady) {
          loading.dismiss();
          // this.statusBar.styleDefault();
          // this.splashScreen.hide();
        }
      });
    });
  }
}
