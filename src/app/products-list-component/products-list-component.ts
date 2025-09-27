import { Component, OnInit } from '@angular/core';
import { IProduct } from '../models/IProduct';
import { ProductsServices } from '../services/products-services';
import { PorductCard } from "../porduct-card/porduct-card";

@Component({
  selector: 'app-products-list-component',
  standalone: true,
  imports: [PorductCard],
  templateUrl: './products-list-component.html',
  styleUrls: ['./products-list-component.css']
})
export class ProductsListComponent implements OnInit {
  products: IProduct[] = [];
  filteredProducts: IProduct[] = [];

  constructor(private productService: ProductsServices) {}

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;          // ✅ keep full list
        this.filteredProducts = data;  // ✅ initial filtered = full list
      },
      error: (err) => console.error('Error fetching products:', err)
    });
  }

  SearchProducts(event: Event) {
    const query = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredProducts = this.products.filter(p =>
      p.title.toLowerCase().includes(query)
    );
  }

  // onfilter(categoryId: number) {
  //   if (categoryId === 0) {
  //     this.filteredProducts = this.products;
  //   } else {
  //     this.productService.getProductsByCategory(categoryId).subscribe({
  //       next: (data) => (this.filteredProducts = data),
  //       error: (err) => console.error('Error filtering products:', err)
  //     });
  //   }
  // }
}
