import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { AnyMxRecord } from 'dns';
import { BehaviorSubject } from 'rxjs';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';
import { CartModalPage } from '../pages/cart-modal/cart-modal.page';
import { CartService } from '../services/cart.service';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'app-Invoice-sale',
  templateUrl: './Invoice-sale.html',
  styleUrls: ['./Invoice-sale.scss'],
})
export class InvoiceSaleComponent implements OnInit {
  public folder!: string | null;


  cart :any[]= [];
  products :any[]= [];
  cartItemCount!: BehaviorSubject<number>;

  @ViewChild('cart', {static: false, read: ElementRef})fab!: ElementRef;
  add: ((index: any) => void) | undefined;
  data: { name: string; code: string; limit: number; account: string; }[] | undefined;

  constructor(private cartService: CartService, private modalCtrl: ModalController,private router:Router) {
    var ctrl = this;

    ctrl.add = add;
    ctrl.data = [
        {
            name: "AiA",
            code: "AI101",
            limit: 25000,
            account: "Life Insurance"
        },
        {
            name: "Cargills",
            code: "CF001",
            limit: 30000,
            account: "Food City"
        }
    ]

    ////////
    function add(index: string) {
        window.alert("Added: " + index);
    }
  }

  ngOnInit() {
   // this.products = this.cartService.getProducts();
    this.cart = this.cartService.getCart();
    this.products = this.cartService.getInvoices();

    this.cartItemCount = this.cartService.getCartItemCount();
  }

  addToCart(product: { id: number; amount: number; }) {
    this.cartService.addProduct(product);
    this.animateCSS('tada');
  }



  animateCSS(animationName: string, keepAnimated = false) {
    const node = this.fab.nativeElement;
    node.classList.add('animated', animationName)

    //https://github.com/daneden/animate.css
    function handleAnimationEnd() {
      if (!keepAnimated) {
        node.classList.remove('animated', animationName);
      }
      node.removeEventListener('animationend', handleAnimationEnd)
    }
    node.addEventListener('animationend', handleAnimationEnd)
  }
  getTotal(id:any){
    let currentOrder= this.products.find(x=>x.contractId==id);
    let total=0;
    currentOrder.invoices.map((x:any)=>{
      total=total+x.total;
    })
    return total;
  }
  async gotToInvoice(id:any){
    this.router.navigate(['/folder/'+id])
  }
  async gotInvoice(event:any){
    debugger;
  //  this.router.navigate(['/folder/'])
  }


}
