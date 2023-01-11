import { Component, HostBinding, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-purchase-invoice-form',
  templateUrl: './purchase-invoice-form.component.html',
  styleUrls: ['./purchase-invoice-form.component.scss'],
})
export class PurchaseInvoiceFormComponent implements OnInit {

  // @HostBinding('class') classes = 'd-flex flex-column h-100 overflow-hidden';

  invoiceForm: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.invoiceForm = this.buildInvoiceForm();
  }

  buildInvoiceForm(): FormGroup {
    return this.fb.group({
      userNumber: [],//string
      invoiceNo: [{ value: null, disabled: true }],//number
      buildingNo: [null],//text,
      dateG: [],//text,
      clientVendorNo: [],//text,
      note: []//text
    });
  }

}
