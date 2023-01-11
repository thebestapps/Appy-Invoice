import { Component, EventEmitter, forwardRef, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormBuilder, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-general-form-two',
  templateUrl: './general-form-two.component.html',
  styleUrls: ['./general-form-two.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => GeneralFormTwoComponent),
    multi: true
  }]
})
export class GeneralFormTwoComponent implements OnInit, ControlValueAccessor {

  @Output() getGeneralTwoValue: EventEmitter<any> = new EventEmitter<any>();

  generalTwo: FormGroup;
  public onTouched: () => {};

  constructor(private fb: FormBuilder) {
    this.generalTwo = this.builfGeneralTwo();
  }

  ngOnInit() {
    this.getGeneralTwoValue.emit(this.generalTwo.value);
  }

  writeValue(val: any): void {
    val && this.generalTwo.setValue(val, { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.generalTwo.valueChanges.subscribe(fn);
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  builfGeneralTwo() {
    return new FormGroup({
      telephone2: new FormControl(null),//number
      officialEName: new FormControl(null),//text,
      officialAName: new FormControl(null),//text
      eLocation: new FormControl(null),//text
      aLocation: new FormControl(null),//text
      isIncludeBranchName: new FormControl(false),//boolean
      isShowHeaderInfoInReports: new FormControl(false),//boolean
      purpose: new FormControl(null),//text
      note: new FormControl(null),//text
    });
  }

}
