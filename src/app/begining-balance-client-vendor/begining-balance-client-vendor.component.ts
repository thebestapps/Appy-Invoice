import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BeginingBalance } from './models/beginingBalance-model';
import { BalanceCommunicationService } from './services/balance-communication.service';
import { BeginingBalanceService } from './services/begining-balance.service';

@Component({
  selector: 'app-begining-balance-client-vendor',
  templateUrl: './begining-balance-client-vendor.component.html',
  styleUrls: ['./begining-balance-client-vendor.component.scss'],
})
export class BeginingBalanceClientVendorComponent implements OnInit {

  title: string = 'Client/Vendor Begining Balance';
  totalCount: any;
  activePageID: number;
  isInfoPageActive: boolean = true;

  constructor(private service: BeginingBalanceService, private communicationService: BalanceCommunicationService, private route: Router) { }

  ngOnInit() {
    this.service.getClientVendorBalance().then((res) => {
      console.log(res)
    }).catch((error) => {
      console.log(error);
    });
    this.getTotalCount();
    this.getNewData();
    this.getCurrentID();
    this.getDeletId();
    this.getIsInfoPageActive();
  }

  getIsInfoPageActive() {
    this.communicationService.getIsInfoPageActive().subscribe((res) => {
      this.isInfoPageActive = res;
    });
  }

  getDeletId() {
    this.communicationService.getDeleteID().subscribe((res) => {
      if (res) {
        this.service.deleteClientVendorBalanceById(res).then((res) => {
          this.route.navigate([`client-vendor-begining-balance/clientVendorBeginingBalance`]);
        });
      }
    });
  }

  getCurrentID() {
    this.communicationService.getCurrrentID().subscribe((res) => {
      if (res) {
        this.getById(res);
      } else {

      }
    });
  }

  getTotalCount() {
    this.service.getTotalCount().then(res => {
      this.totalCount = Object.values(res[0])[0];
      if (this.totalCount) {
        this.activePageID = 1;
        this.routeToActivatedId(1)
      }
      else {
        this.route.navigate([`client-vendor-begining-balance/clientVendorBeginingBalance`]);
      }
    });
  }

  getNewData() {
    this.communicationService.getBalanceData().subscribe((res: BeginingBalance) => {
      if (res) {
        this.saveDetails(res);
      }
    });
  }

  saveDetails(data: BeginingBalance) {
    data.dateG = data.dateG ? data.dateG.toString() : '';
    if (data.transactionNo) {
      this.service.updateClientVendorBalance(data).then((res) => {
        this.getTotalCount();
      });
    } else {
      this.service.createProduct(data).then((res) => {
        this.routeToActivatedId(res.lastId)
        this.getTotalCount();
      });
    }
  }

  nextID() {
    if (this.activePageID != this.totalCount) {
      this.activePageID++;
      this.routeToActivatedId(this.activePageID);
      this.getById(this.activePageID);
    }
  }

  lastID() {
    this.routeToActivatedId(this.totalCount);
    this.getById(this.totalCount);
  }

  previousID() {
    if (this.activePageID != 1) {
      this.activePageID--;
      this.routeToActivatedId(this.activePageID);
      this.getById(this.activePageID);
    }
  }

  firstID() {
    this.activePageID = 1
    this.routeToActivatedId(1);
    this.getById(1);
  }

  getById(id: number) {
    this.service.getClientVendorBalanceById(id).then((res) => {
      // this.activePageID = id;
      this.communicationService.sendActivatedData(res)
    }).catch((error) => {
      if (this.totalCount) {
        console.log(`Id: ${id} doesnot exist`);
        const currentId = ++id
        // this.getById(currentId)
        this.routeToActivatedId(currentId);
      }else{
        this.route.navigate([`client-vendor-begining-balance/clientVendorBeginingBalance`]);
      }
    });
  }

  routeToActivatedId(activeId: number) {
    this.route.navigate([`client-vendor-begining-balance/clientVendorBeginingBalance/${activeId}`]);
  }
}
