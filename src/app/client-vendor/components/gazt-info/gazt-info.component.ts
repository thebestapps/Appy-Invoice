import { Component, EventEmitter, forwardRef, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-gazt-info',
  templateUrl: './gazt-info.component.html',
  styleUrls: ['./gazt-info.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => GaztInfoComponent),
    multi: true
  }]
})
export class GaztInfoComponent implements OnInit, ControlValueAccessor {

  @Output() gaztFormInitialValue: EventEmitter<any> = new EventEmitter<any>();

  gaztInfo: FormGroup;
  public onTouched: () => {};

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.gaztInfo = this.builfgaztInformation();
    this.gaztFormInitialValue.emit(this.gaztInfo.value);
  }

  writeValue(val: any): void {
    val && this.gaztInfo.setValue(val, { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.gaztInfo.valueChanges.subscribe(fn);
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  builfgaztInformation() {
    return this.fb.group({
      appartmentNum: [null],//number
      street_Eng: [null],//text
      street_Arb: [null],//text
      district_Eng: [null],//text
      district_Arabic: [null],//text
      city_Eng: [null],//text
      city_Arb: [null],//text
      country_Eng: [null],//text
      country_Arb: [null],//text
      POBoxAdditionalNum: [null],//number,
      POBox: [null],//number
      secondBusinessID: [null],//text
      secondBusinessIDType: [null],//text
    });
  }
}
