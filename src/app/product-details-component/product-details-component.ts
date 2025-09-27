import { Component, EventEmitter, Output } from '@angular/core';
import { CurrencyPipe, DatePipe, NgIf } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../models/IProduct';
import { ProductsServices } from '../services/products-services';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, NgIf],
  templateUrl: './product-details-component.html',
  styleUrls: ['./product-details-component.css']
})
export class ProductDetailsComponent {
  productId?: number;
  product?: IProduct;

  @Output() close = new EventEmitter<void>();

  constructor(
    private route: ActivatedRoute,
    private productService: ProductsServices
  ) {
     this.productId = Number(this.route.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.productId) {
      this.product = this.productService.getProductById(this.productId);
    }
  }

  onClose() {
    this.close.emit(); // useful only if showing in a modal
  }
}
