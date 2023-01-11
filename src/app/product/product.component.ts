import { Component, OnInit } from '@angular/core';
import { productConstants } from './constants/product.constants';
import { ProductData } from './model/product.interface';
import { ProductCommunicationService } from './service/product-communication.service';
import { ProductDataManupilationService } from './service/product-data-manupilation.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {

  title: string = productConstants.title;

  constructor(private productService: ProductCommunicationService, private product: ProductDataManupilationService) { }

  ngOnInit() {
    // this.getProductDetails();
  }

  getProductDetails() {
    this.productService.getProductData().subscribe((res: ProductData) => {
      this.storeProductData(res);
    });
  } 

  storeProductData(res: ProductData) {
    this.product.createProduct(res);
  }
}
