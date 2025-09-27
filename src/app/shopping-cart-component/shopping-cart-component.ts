import { Component, inject, OnInit } from '@angular/core';
import { IProduct } from '../models/IProduct';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ProductsServices } from '../services/products-services';
import { ICartProduct } from '../models/ICartProduct';

@Component({
  selector: 'app-shopping-cart-component',
  imports: [CurrencyPipe,DatePipe],
  templateUrl: './shopping-cart-component.html',
  styleUrl: './shopping-cart-component.css'
})
export class ShoppingCartComponent implements OnInit {

  cartItems: ICartProduct[] = [];
  total: number = 0;

  productservice = inject(ProductsServices)
    ngOnInit(): void {
    this.cartItems = this.productservice.getAllCartProduct();
    this.updateTotal();
  }

  addToCart(product1: IProduct): void {
      
      if(product1){
        if (this.cartItems.find(p => p.product.id == product1.id)){
          var result = this.cartItems.findIndex(p => p.product.id == product1.id)  
          this.cartItems[result].quantity += 1   
        }
        else{
          this.cartItems.push({
            product : product1,
            quantity : 1
          })
        }
        this.productservice.updateCartItems(this.cartItems);
        this.updateTotal()
      }
      
  }

  removeItem(id: number): void {
    this.cartItems = this.cartItems.filter(item => item.product.id !== id);
    this.productservice.updateCartItems(this.cartItems);
    this.updateTotal();
  }

  clearCart(): void {
    this.cartItems = [];
    this.productservice.clearCartItems()
    this.total = 0;
  }

  private updateTotal(): void {
    this.total = this.cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }
}
