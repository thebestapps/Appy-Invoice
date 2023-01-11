import { Component, EventEmitter, forwardRef, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ImagePicker } from '@awesome-cordova-plugins/image-picker/ngx';

@Component({
  selector: 'app-gazt-information',
  templateUrl: './gazt-information.component.html',
  styleUrls: ['./gazt-information.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => GaztInformationComponent),
    multi: true
  },
    ImagePicker]
})
export class GaztInformationComponent implements OnInit, ControlValueAccessor {

  @Output() getGAZTInfoValue: EventEmitter<any> = new EventEmitter<any>();

  gaztInformation: FormGroup;
  public onTouched: () => {};

  constructor(private fb: FormBuilder, private imagePicker: ImagePicker) {
    this.gaztInformation = this.builfgaztInformation();
  }

  ngOnInit() {
    this.getGAZTInfoValue.emit(this.gaztInformation.value);
  }

  writeValue(val: any): void {
    val && this.gaztInformation.setValue(val, { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.gaztInformation.valueChanges.subscribe(fn);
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
      companyIconLocation: [{ value: null, disabled: true }],//text
      companyIconLocationA4: [{ value: null, disabled: true }],//text
      isDifferentLogoForA4: [null]
    });
  }

  iconChange(e: any, controlName: string) {
    this.gaztInformation.controls[controlName].setValue(e.target.files[0].name)
  }

}
