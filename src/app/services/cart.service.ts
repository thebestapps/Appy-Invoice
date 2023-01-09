
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  amount: number;
}
@Injectable({
  providedIn: 'root'
})
export class CartService {
  data: Product[] = [
    { id: 0, name: 'Pizza Salami', price: 8.99, amount: 0 },
    { id: 1, name: 'Pizza Classic', price: 5.49, amount: 0 },
    { id: 2, name: 'Sliced Bread', price: 4.99, amount: 0 },
    { id: 3, name: 'Salad', price: 6.99, amount: 0 }
  ];
orders:any[]=[
  { contractId: 1, eName: 'eeeName', aName: 'aaaName',date:'10-10-2020', price: 8.99, qty: 0 ,total :0,tax:0,unit:'Pcs',
  invoices:[
    {orderId: 1, eName: 'Pizza Salami', aName: 'Pizza Salami', price: 99, qty: 1 ,total :92,tax:2,discount:9,unit:'Pcs'},
    {orderId: 2, eName: 'Pizza Salami', aName: 'Pizza Salami', price: 400, qty: 2 ,total :700,tax:50,discount:100,unit:'Pcs'},
    ]},
  { contractId: 2, eName: 'cccName', aName: 'bbbName',date:'10-10-2020', price: 8.99, qty: 0 ,total :0,tax:0,unit:'Pcs',
  invoices:[
    {orderId: 11, eName: 'Pizza Salami', aName: 'pizda',  price: 99, qty: 1 ,total :92,tax:2,discount:9,unit:'Pcs'},
    {orderId: 22, eName: 'Shami', aName: 'shami',price: 400, qty: 2 ,total :700,tax:50,discount:100,unit:'Pcs'},
    {orderId: 33, eName: 'beef', aName: 'beef',  price: 100, qty: 1 ,total :92,tax:2,discount:10,unit:'Pcs'},
    {orderId: 44, eName: 'Mutton', aName: 'mutton',price: 500, qty: 4 ,total :1800,tax:50,discount:100,unit:'Pcs'}]}]

  private cart :any[]= [];
  private cartItemCount = new BehaviorSubject(0);

  constructor() {}

  getProducts() {
    return this.data;
  }


  getInvoices() {
    return this.orders;
  }

  getInvoicesById(id:any) {
    let contract =this.orders.find(x=>x.contractId==id);
    return contract.invoices;
  }

  addInvoice(order:any) {
    this.orders.push(order);
  }
  editInvoice(order:any) {
    this.orders.map(x=>{
      if(x.orderId==order.orderId){
        x=order;
      }
    })
    return this.orders;
  }


  getCart() {
    return this.cart;
  }

  getCartItemCount() {
    return this.cartItemCount;
  }

  addProduct(product: { id: number; amount: number; }) {
    let added = false;
    for (let p of this.cart) {
      if (p.id=== product.id) {
        p.amount += 1;
        added = true;
        break;
      }
    }
    if (!added) {
      product.amount = 1;
      this.cart.push(product);
    }
    this.cartItemCount.next(this.cartItemCount.value + 1);
  }

  decreaseProduct(product:{ id: number; amount: number; }) {
    for (let [index, p] of this.cart.entries()) {
      if (p.id === product.id) {
        p.amount -= 1;
        if (p.amount == 0) {
          this.cart.splice(index, 1);
        }
      }
    }
    this.cartItemCount.next(this.cartItemCount.value - 1);
  }

  removeProduct(product: any) {
    for (let [index, p] of this.cart.entries()) {
      if (p.id === product.id) {
        this.cartItemCount.next(this.cartItemCount.value - p.amount);
        this.cart.splice(index, 1);
      }
    }
  }
}
