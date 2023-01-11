import { Component, EventEmitter, forwardRef, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ClientVendorFormComponent } from '../client-vendor-form/client-vendor-form.component';

@Component({
  selector: 'app-options',
  templateUrl: './options.component.html',
  styleUrls: ['./options.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => OptionsComponent),
    multi: true
  }]
})
export class OptionsComponent implements OnInit, ControlValueAccessor {

  @Output() optionsFormInitialValue: EventEmitter<any> = new EventEmitter<any>();

  optionsForm: FormGroup;

  public onTouched: () => {};

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.optionsForm = this.buildForm();
    this.optionsFormInitialValue.emit(this.optionsForm.value);
  }

  writeValue(val: any): void {
    val && this.optionsForm.setValue(val, { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.optionsForm.valueChanges.subscribe(fn);
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  buildForm() {
    return this.fb.group({
      discountPercentage: []//number
    });
  }

}
