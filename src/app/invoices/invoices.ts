import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { AnyMxRecord } from 'dns';
import { BehaviorSubject } from 'rxjs';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';
import { CartModalPage } from '../pages/cart-modal/cart-modal.page';
import { CartService } from '../services/cart.service';
import { DatabaseService } from '../services/database.service';

@Component({
  selector: 'app-invoices',
  templateUrl: './invoices.html',
  styleUrls: ['./invoices.scss'],
})
export class InvoicesComponent implements OnInit {
 
  export = null;
  newProduct = 'My cool product';
  invoices :any[]= [];
  products :any[]= [];
  cartItemCount!: BehaviorSubject<number>;

  @ViewChild('cart', {static: false, read: ElementRef})fab!: ElementRef;

  constructor(private cartService: CartService, private modalCtrl: ModalController,private router:Router,private databaseService: DatabaseService) {}

  ngOnInit() {
    this.invoices = this.cartService.getInvoices();

    this.cartItemCount = this.cartService.getCartItemCount();
  }

  
  getTotal(id:any){
    // let currentOrder= this.products.find(x=>x.contractId==id);
    // let total=0;
    // currentOrder.invoices.map((x:any)=>{
    //   total=total+x.total;
    // })
    // return total;
  }
  async gotToInvoice(id:any){
    this.router.navigate(['/invoice-detail/'+id])
  }
  loadProducts() {
    this.databaseService.getInvoiceList().subscribe((res:any) => {
      this.products = res.values;
    });
  }

  // Mode is either "partial" or "full"
  async createExport(mode: any) {
    const dataExport = await this.databaseService.getDatabaseExport(mode);
    this.export = dataExport.export;
  }

  async addProduct() {
    await this.databaseService.addDummyInvoice(this.newProduct);
    this.newProduct = '';
    this.loadProducts();
  }

  async deleteProduct(product: { id: any; }) {
    await this.databaseService.deleteInvoice(product.id);
    this.products = this.products.filter(p => p != product);
  }

  // For testing..
  deleteDatabase() {
    this.databaseService.deleteDatabase();
  }
  
}
