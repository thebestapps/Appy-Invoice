import { Component, EventEmitter, forwardRef, HostBinding, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-basic-form',
  templateUrl: './basic-form.component.html',
  styleUrls: ['./basic-form.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => BasicFormComponent),
    multi: true
  }]
})
export class BasicFormComponent implements OnInit, ControlValueAccessor {

  @Output() basicFormInitialValue: EventEmitter<any> = new EventEmitter<any>();

  basicForm: FormGroup;
  public onTouched: () => {};

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.basicForm = this.buidForm();
    this.basicFormInitialValue.emit(this.basicForm.value);
  }

  writeValue(val: any): void {
    val && this.basicForm.setValue(val, { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.basicForm.valueChanges.subscribe(fn);
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  buidForm(): FormGroup {
    return this.fb.group({
      clientVendorNo: [{ value: null, disabled: true }],
      typeOfClientOrVendor: [],
      userNumber: [],
      eName: [],
      aName: [],
      eDescription: [],
      aDescription: [],
      VATID: [],
    })
  }

}
