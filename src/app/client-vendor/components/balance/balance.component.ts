import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-balance',
  templateUrl: './balance.component.html',
  styleUrls: ['./balance.component.scss'],
})
export class BalanceComponent implements OnInit {

  balanceForm: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.balanceForm = this.buildForm();
  }

  buildForm(): FormGroup {
    return this.fb.group({
      btnReCalculateForm_CtrlClientVendor_Balance: [],
      btnReCalcTransactionBalances_CtrlClientVendor_Balance: [],
      btnRunningBalance_CtrlClientVendor_Balance: []
    })
  }

}
