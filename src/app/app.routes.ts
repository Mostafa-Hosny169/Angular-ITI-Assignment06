import { Routes } from '@angular/router';
import { ProductsListComponent } from './products-list-component/products-list-component';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { PorductCard } from './porduct-card/porduct-card';
import { ShoppingCartComponent } from './shopping-cart-component/shopping-cart-component';
import { NotFoundComponent } from './not-found-component/not-found-component';
import { ProductDetailsComponent } from './product-details-component/product-details-component';
import { Register } from './register/register';
import { LoginFormComponent } from './login-form-component/login-form-component';
import { authenticationGuard } from './authentication-guard';

export const routes: Routes = [
    {
        path : "",
        component : ProductsListComponent
    },
    {
        path : "registration",
        component : Register,
        canActivate : [authenticationGuard]
    },
    {
        path : "login",
        component : LoginFormComponent, 
        canActivate : [authenticationGuard]
    },

    {
        path : "Home",
        component : ProductsListComponent
    },
    {
        path: 'about', component:  About 
    },
    { path: 'contact', component: ContactUs },
    { path: 'cart', component: ShoppingCartComponent },
    { path: 'product/:id', component: ProductDetailsComponent },
    { path: '**', component: NotFoundComponent }
    

];
