import { Component, ElementRef, HostBinding, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { debounceTime } from 'rxjs/internal/operators/debounceTime';
import { distinctUntilChanged } from 'rxjs/internal/operators/distinctUntilChanged';
import { InvoiceManupilationService } from '../../services/invoice-manupilation.service';

@Component({
  selector: 'app-invoicedetails',
  templateUrl: './invoicedetails.component.html',
  styleUrls: ['./invoicedetails.component.scss'],
})
export class InvoicedetailsComponent implements OnInit {

  @ViewChild("itemNo") itemNoValue: ElementRef;

  @HostBinding('class') classes = 'd-flex flex-column h-100 overflow-hidden';

  itemForm: FormGroup;
  isErrorMsg: boolean;
  discountFormat: any;

  constructor(private fb: FormBuilder, private service: InvoiceManupilationService) {
    this.discountFormat = '###.# %';
  }

  ngOnInit() {
    this.itemForm = this.buildItemForm();
    this.registerItemInput();
    this.itemForm.valueChanges
  }

  registerItemInput() {
    const itemNoValue = this.itemForm.controls['itemNo'].valueChanges;
    itemNoValue.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe((res) => {
      if (res) {
        this.getInvoiceDetailsByBarcode(res);
      }
    });
  }

  getInvoiceDetailsByBarcode(value: string) {
    this.service.getProductByItem(value).then((res) => {
      this.isErrorMsg = false;
      this.itemForm.patchValue(res);
      this.itemForm.controls['unitNo'].setValue(res.unitNo_defaultSell);
      this.itemForm.controls['taxRate1_Percentage'].setValue(res.taxPercent);
      this.itemForm.controls['price'].setValue(res.sellPrice1);
      this.itemForm.controls['discount'].setValue(res.discount);
    }).catch((error) => {
      this.isErrorMsg = true;
      console.log(error);
    });
  }

  buildItemForm(): FormGroup {
    return this.fb.group({
      invoiceNo: [1],
      itemNo: [null],//item number
      aName: [],
      eName: [],
      quantity: [],//quantity
      unitNo: [],//unit
      price: [],//price
      discount: [],//discount
      discountPercent: [],
      taxRate1_total: [{ value: null, disabled: true }],//vat amount
      taxRate1_Percentage: [],//vat%
      totalPlusTax: [{ value: null, disabled: true }],//(Qty*Price)+VAT amount
      total: [{ value: null, disabled: true }],//grand total
    });
  }

  submitInvoiceBuyDetails() {
    this.service.createInvoiceBuyDetails(this.itemForm.value).then((res) => {
      console.log(res)
    }).catch((erro) => {
      console.log(erro)
    });
  }

}
