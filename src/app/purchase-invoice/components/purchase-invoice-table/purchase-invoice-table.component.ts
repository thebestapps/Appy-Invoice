import { Component, HostBinding, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InvoiceList } from '../../models/purchase-invoice.model';

@Component({
  selector: 'app-purchase-invoice-table',
  templateUrl: './purchase-invoice-table.component.html',
  styleUrls: ['./purchase-invoice-table.component.scss'],
})
export class PurchaseInvoiceTableComponent implements OnInit {

  @HostBinding('class') classes = '';

  invoiceListData: any[] = [];

  constructor() { }
  ngOnInit(): void {

  }
}
