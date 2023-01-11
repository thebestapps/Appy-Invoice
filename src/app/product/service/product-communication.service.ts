import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { ProductData } from '../model/product.interface';

@Injectable()
export class ProductCommunicationService {

  productData: Subject<ProductData> = new Subject<ProductData>();
  productList: Subject<ProductData[]> = new Subject<ProductData[]>();

  constructor() { }

  //update products
  sendProductData(product: ProductData) {
    this.productData.next(product);
  }

  getProductData(): Observable<ProductData> {
    return this.productData.asObservable();
  }

  /*
  get list of products
  */
  sendProductList(product: ProductData[]) {
    this.productList.next(product);
  }

  getProductList(): Observable<ProductData[]> {
    return this.productList.asObservable();
  }



}
