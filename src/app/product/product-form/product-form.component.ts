import { Component, HostBinding, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductData } from '../model/product.interface';
import { ProductCommunicationService } from '../service/product-communication.service';
import { ProductDataManupilationService } from '../service/product-data-manupilation.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {

  @HostBinding('class') classes = 'd-flex flex-column h-100 overflow-hidden';

  productForm: FormGroup;

  constructor(private fb: FormBuilder,
    private router: Router,
    private product: ProductDataManupilationService,
    private productCommunicationService: ProductCommunicationService,
    private activatedRouter: ActivatedRoute) { }

  ngOnInit() {
    this.productForm = this.buildProductForm();
    this.activatedRouter.params.subscribe((res: any) => {
      const id = +res.id
      if (id) {
        this.patchForm(id)
      }
    });
    // 
  }

  patchForm(id: any) {
    this.product.getProductById(id).then((res) => {
      this.productForm.patchValue(res);
    });
  }

  buildProductForm(): FormGroup {
    return this.fb.group({
      serialNo: [],
      lblBarCodeSearch: [],
      itemNo: [],
      aName: [],
      eName: [],
      unitNo_defaultSell: [],
      barcodeFormat: [],
      barCode: [],
      taxPurchaseAmount: [],
      taxPurchasePercent: [],
      tax_isUseSeparateFieldsForTax: [false],
      taxPercent: [],
      discount: [],
      discount_Percentage: [],
      sellPrice1: [],
      sellPrice2: [],
      sellPrice3: [],
      sellPrice4: [],
    });
  }

  saveProductData() {
    if (this.productForm.value.itemNo) {
      this.product.updateProduct(this.productForm.value).then((res) => {
        this.navigateTolistingPage();
      });
    } else {
      this.product.createProduct(this.productForm.value).then((res) => {
        this.navigateTolistingPage();
      });
    }
  }

  navigateTolistingPage() {
    setTimeout(() => {
      this.router.navigate(['/product/productList'])
    }, 100);
  }

}
