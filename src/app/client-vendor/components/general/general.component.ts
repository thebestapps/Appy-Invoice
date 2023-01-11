import { Component, EventEmitter, forwardRef, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-general',
  templateUrl: './general.component.html',
  styleUrls: ['./general.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => GeneralComponent),
    multi: true
  }]
})
export class GeneralComponent implements  OnInit, ControlValueAccessor {

  @Output() generalFormInitialValue: EventEmitter<any> = new EventEmitter<any>();

  generalForm: FormGroup;
  public onTouched: () => {};

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.generalForm = this.buildGeneralForm();
    this.generalFormInitialValue.emit(this.generalForm.value);
  }
  
  writeValue(val: any): void {
    val && this.generalForm.setValue(val, { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.generalForm.valueChanges.subscribe(fn);
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  buildGeneralForm() {
    return this.fb.group({
      mainContract1: [],//text
      mainContract2: [],//text
      mainContract3: [],//text
      mainContract4: [],//text
      accountNo: [],//number
      IDCard: [],//number
      address: [],//text
      warnMaxBalance: [],//number
      warnMinBalance: [],//number
      maxBalanceAllowed: [],//number
      minBalanceAllowed: [],//number
      note: []//text
    })
  }

}
