import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { IProduct } from '../models/IProduct';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsServices } from '../services/products-services';

@Component({
  selector: 'app-porduct-card',
  imports: [CurrencyPipe , DatePipe , RouterLink],
  templateUrl: './porduct-card.html',
  styleUrl: './porduct-card.css'
})
export class PorductCard {
    @Input() product! : IProduct;
    private productService = inject(ProductsServices);

    AddToCart(){
          this.productService.AddProductRoCart(this.product.id);
    }
}
