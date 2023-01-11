import { Component, HostBinding, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductData } from '../model/product.interface';
import { ProductCommunicationService } from '../service/product-communication.service';
import { ProductDataManupilationService } from '../service/product-data-manupilation.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {

  @HostBinding('class') classes = 'd-flex flex-column h-100 overflow-hidden';

  productList: ProductData[];

  constructor(private product: ProductDataManupilationService,
    private productCommunicationService: ProductCommunicationService,
    private route: Router) { }

  ngOnInit() {
    this.sendProductList();
  }

  sendProductList() {
    this.product.getProducts().then((list: ProductData[]) => {
      this.productList = list;
    });
  }

  async deleteProduct(productId: number) {
    await this.product.deleteProductById(productId);
    this.productList = this.productList.filter((p: ProductData) => p.itemNo !== productId);
  }

  onEdit(productId: number) {
    this.product.getProductById(productId).then((res) => {
      this.productCommunicationService.sendProductData(res);
      this.route.navigate([`product/productForm/${productId}`]);
    });
  }

}
