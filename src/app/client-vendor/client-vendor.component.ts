import { Component, OnInit } from '@angular/core';
import { ClientVendor } from './models/client-vendor.model';

@Component({
  selector: 'app-client-vendor',
  templateUrl: './client-vendor.component.html',
  styleUrls: ['./client-vendor.component.scss'],
})
export class ClientVendorComponent implements OnInit {



  title: string = 'Client/Vendor';

  constructor() { }

  ngOnInit() { }

  

}
