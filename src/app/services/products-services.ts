import { Injectable } from '@angular/core';
import { IProduct } from '../models/IProduct';
import { ICategory } from '../models/ICategory';
import { ICartProduct } from '../models/ICartProduct';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ProductsServices {
    categories : ICategory[] = [
    {
      ID : 1 ,
      CategoryName : "Mobiles Phones" 
    },
    {
      ID : 2 ,
      CategoryName : "Laptops" 
    },
    {
      ID :3 ,
      CategoryName : "HeadPhones" 
    },
    {
      ID : 4 ,
      CategoryName : "Smart Watches" 
    }
  ]
   products : IProduct[]=  []
  
  constructor(private http: HttpClient) {
    this.getAllProducts().subscribe({
       next: (data) => {
        this.products = data;          // ✅ keep full list
      },
      error: (err) => console.error('Error fetching products:', err)
    });
  }
  CartProducts : ICartProduct[]=  []
   private apiUrl = 'https://fakestoreapi.com/products';

  getAllProducts(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(this.apiUrl);
  }
  
  getAllProductsbyName(query : string): IProduct[] {
    return this.products.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
  }
  
  getProductsByCategory(categoryId: number): IProduct[] {
    return this.products.filter(p => p.Cateogry.ID === categoryId);
  }
    getProductsById(Id: number): IProduct[] | undefined {
    return this.products.filter(p => p.id === Id);
  }
  getProductById(id: number): IProduct | undefined {
  return this.products.find(p => p.id === id);

}

  
  getAllCategories(): ICategory[] {
    return this.categories;
  }
  AddProductRoCart(id : number){
      let product1 : IProduct | undefined = this.getProductById(id);
      if(product1){
        if (this.CartProducts.find(p => p.product.id == product1.id)){
          var result = this.CartProducts.findIndex(p => p.product.id == product1.id)  
          this.CartProducts[result].quantity += 1   
        }
        else{
          this.CartProducts.push({
            product : product1,
            quantity : 1
          })
        }
      }
      
  }
  getAllCartProduct(){
    return this.CartProducts
  }
  clearCartItems(){
    this.CartProducts = []
  }
  updateCartItems( cardProducts : ICartProduct[]){
    this.CartProducts = cardProducts;
  }
}

