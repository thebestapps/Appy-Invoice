import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, AlertController } from '@ionic/angular';
import { Product, CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart-modal',
  templateUrl: './cart-modal.page.html',
  styleUrls: ['./cart-modal.page.scss'],
})
export class CartModalPage implements OnInit {

  cart: Product[] = [];
  @Input() detail:any;
  @Input()  isReadOnly:boolean =false;
  eName:any='';
  contact:any='';
  aName:any='';
  price:any='';
  qty:any='';
  total:any='';
  discount:any;
  constructor(private cartService: CartService, private modalCtrl: ModalController, private alertCtrl: AlertController) { }

  ngOnInit() {
    // this.cart = this.cartService.getCart();
    this.contact =this.detail.orderId;
    this.eName =this.detail.eName;
    this.aName =this.detail.aName;
    this.qty =this.detail.qty;
    this.price =this.detail.price;
    this.total =this.detail.total;
    this.discount =this.detail.tax;
  }

  decreaseCartItem(product: { id: number; amount: number; }) {
    this.cartService.decreaseProduct(product);
  }

  increaseCartItem(product: { id: number; amount: number; }) {
    this.cartService.addProduct(product);
  }

  removeCartItem(product: any) {
    this.cartService.removeProduct(product);
  }

  getTotal() {
  let total = this.detail.price * this.detail.qty;
  let totalDiscount =  this.detail.qty * this.detail.discount>0?this.detail.discount:0;
  let totalTax = this.detail.qty * this.detail.tax;
  this.detail.total= (total+ totalTax) - totalDiscount;
  return this.detail.total;
  }

  close() {
    this.modalCtrl.dismiss();
  }

  async checkout() {
    // Perfom PayPal or Stripe checkout process
    this.modalCtrl.dismiss();
    let alert = await this.alertCtrl.create({
      header: 'Thanks for your Order!',
      message: 'We will deliver your food as soon as possible',
      buttons: ['OK']
    });
    // alert.present().then(() => {
    //   this.modalCtrl.dismiss();
    // });
  }
}
