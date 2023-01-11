import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';
import { CartModalPage } from '../pages/cart-modal/cart-modal.page';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
})
export class FolderPage implements OnInit {
  public folder!: string | null;

  cart :any[]= [];
  products :any[]= [];
  cartItemCount!: BehaviorSubject<number>;

  @ViewChild('cart', {static: false, read: ElementRef})fab!: ElementRef;

  constructor(private cartService: CartService, private modalCtrl: ModalController,private route:ActivatedRoute) {}
  contractId :number =0;
  ngOnInit() {
    console.log(this.route.snapshot)
    this.contractId = this.route.snapshot.params['id'];
    this.products = this.cartService.getInvoicesById(this.contractId);
    this.cart = this.cartService.getCart();
    this.cartItemCount = this.cartService.getCartItemCount();
  }

  addToCart(product: { id: number; amount: number; }) {
    this.cartService.addProduct(product);
    this.animateCSS('tada');
  }

  async openCart(obj:any,isReadOnly=false) {
    this.animateCSS('bounceOutLeft', true);

    let modal = await this.modalCtrl.create({
      component: CartModalPage,
      cssClass: 'cart-modal',
      componentProps :{
        'detail' :obj,
        'isReadOnly':isReadOnly
      }
    });
    modal.onWillDismiss().then(() => {
      this.fab.nativeElement.classList.remove('animated', 'bounceOutLeft')
      this.animateCSS('bounceInLeft');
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
}
