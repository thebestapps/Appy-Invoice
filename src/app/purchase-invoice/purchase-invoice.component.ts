import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-purchase-invoice',
  templateUrl: './purchase-invoice.component.html',
  styleUrls: ['./purchase-invoice.component.scss'],
})
export class PurchaseInvoiceComponent implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {
    this.router.events.subscribe((res)=>{
      if (res instanceof NavigationEnd) {
        console.log(res)
      }
    })
  }

  navigateBack(){

  }

}
