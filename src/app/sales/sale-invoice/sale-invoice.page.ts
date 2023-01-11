import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-sale-invoice',
  templateUrl: './sale-invoice.page.html',
  styleUrls: ['./sale-invoice.page.scss'],
})
export class SaleInvoicePage implements OnInit {
  salesInvoiceForm: FormGroup;

  public data: any[] = [];

  readonly allowedPageSizes = [5, 10, 'all'];

  readonly displayModes = [{ text: "Display Mode 'full'", value: 'full' }, { text: "Display Mode 'compact'", value: 'compact' }];

  displayMode = 'full';

  public showPageSizeSelector = true;

  showInfo = true;

  showNavButtons = true;

  constructor(
    private fb: FormBuilder
  ) {
    for (let i = 0; i <= 100; i++) {
      this.data.push(
        {
          id: i + 1,
          Model: "E1X" + (i + Math.random().toFixed()),
          Name: "Samsung TV",
          Unit: "1",
          Qry: "2",
          Price: "1200",
          Discount: "12%",
          Total: "1300",
          VAT: "17%",
          "Net Value": "200"
        }
      )
    }
  }

  ngOnInit() {
    this.salesInvoiceForm = this.buildInvoiceForm();
  }



  customizeColumns(columns: { width: number; }[]) {
    columns[0].width = 70;
  }

  get isCompactMode() {
    return this.displayMode === 'compact';
  }


  buildInvoiceForm(): FormGroup {
    return this.fb.group({
      
    });
  }
}
