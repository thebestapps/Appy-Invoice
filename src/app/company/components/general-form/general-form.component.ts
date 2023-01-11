import { Component, EventEmitter, forwardRef, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-general-form',
  templateUrl: './general-form.component.html',
  styleUrls: ['./general-form.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => GeneralFormComponent),
    multi: true
  }]
})
export class GeneralFormComponent implements OnInit, ControlValueAccessor {

  @Output() generalForm: EventEmitter<any> = new EventEmitter<any>();

  generalOne: FormGroup;
  now: Date = new Date()
  public onTouched: () => {};

  constructor(private fb: FormBuilder) {
    this.generalOne = this.builfgeneralOne();
  }

  ngOnInit() {
    this.generalForm.emit(this.generalOne.value);
  }

  writeValue(val: any): void {
    val && this.generalOne.setValue(val, { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.generalOne.valueChanges.subscribe(fn);
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }


  builfgeneralOne() {
    return this.fb.group({
      businessRegistrationNo: [{ value: null, disabled: true }],//number
      companyNo: [null],//number
      aName: [null],//text
      eName: [null],//text
      telephone1: [null],//number
      address: [null],//text
      dateOfEstablishment: [new Date()],//date
    });
  }

}
