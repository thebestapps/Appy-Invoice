import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';
import { CartModalPage } from '../pages/cart-modal/cart-modal.page';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-invoice-detail',
  templateUrl: './invoice-detail.html',
  styleUrls: ['./invoice-detail.scss'],
})
export class InvoiceDetailComponent implements OnInit {
  public folder!: string | null;
  @ViewChild('cart', {static: false, read: ElementRef})fab!: ElementRef;

  cart :any[]= [];
  products :any[]= [];
  cartItemCount!: BehaviorSubject<number>;

  contractId: any;

  constructor(private cartService: CartService, private modalCtrl: ModalController,private router:Router,private route:ActivatedRoute) {}

  ngOnInit() {
    this.contractId = this.route.snapshot.params['id'];
    this.products = this.cartService.getInvoicesById(this.contractId);
    this.cart = this.cartService.getCart();
    this.cart = this.cartService.getCart();
    this.products = this.cartService.getInvoices();

    this.cartItemCount = this.cartService.getCartItemCount();
  }

  addToCart(product: { id: number; amount: number; }) {
    this.cartService.addProduct(product);
    this.animateCSS('tada');
  }


  async openCart(obj:any,isReadOnly=false) {
   // this.animateCSS('bounceOutLeft', true);

    let modal = await this.modalCtrl.create({
      component: CartModalPage,
      cssClass: 'cart-modal',
      componentProps :{
        'detail' :obj,
        'isReadOnly':isReadOnly
      }
    });
    modal.onWillDismiss().then(() => {
      // this.fab.nativeElement.classList.remove('animated', 'bounceOutLeft')
      // this.animateCSS('bounceInLeft');
    });
    modal.present();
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
