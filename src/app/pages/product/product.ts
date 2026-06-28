import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from "../../ui/card/card";
import { ApiService } from '../../api-service';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
data: any= [];
constructor(private api: ApiService,private cdr: ChangeDetectorRef) {}

ngOnInit(){
  this.api.getAllProducts().subscribe((res)=>{
    this.data = res;
    this.cdr.detectChanges();
  })
}
  // data: any= [
  //   {id: 1, name: 'Nike Air Max 270', description: 'A stylish running shoe featuring a large Air unit in the heel for maximum comfort and cushioning during daily wear.', price: 1000, imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSADwgODzX9DFrD3q_YPTlNajBGedNv6NWYFsR54cIpEunS_RrBzozhURX0&s=10'},
  //   {id: 2, name: 'Adidas Ultraboost 22', description: 'A high-performance running shoe with responsive boost technology and a sleek design.', price: 2000, imageUrl: 'https://video.gumlet.io/6756cb7c63a84726545e7f0a/6a2a309ae9db499e93f07284/thumbnail-1-0.png?format=auto'},
  //   {id: 3, name: 'Puma RS-X', description: 'A retro-inspired running shoe with a bold design and superior cushioning.', price: 500, imageUrl: 'https://hirelshoes.com/cdn/shop/files/DSC_1883b.jpg?v=1717149058&width=1445'},
  //   {id: 4, name: 'Reebok Classic Leather', description: 'A timeless favorite with a clean look and comfortable fit.', price: 1500, imageUrl: 'https://cdn00.nnnow.com/web-images/medium/styles/9DRR7V1GKGK/1763534470234/1.jpg'},
  //   {id: 5, name: 'New Balance 990', description: 'A premium running shoe with exceptional support and durability.', price: 1200, imageUrl: 'https://img.lazcdn.com/g/p/3263ac573aa120093e2cd6decaa1081f.jpg_720x720q80.jpg'},
  //   {id: 6, name: 'Asics Gel-Kayano', description: 'A stability shoe designed for overpronators with maximum support.', price: 800, imageUrl: 'https://www.flatshop.in/wp-content/uploads/2023/08/cgpwb_512-e1692863831950.webp'},
  //   {id: 7, name: 'Converse Chuck Taylor', description: 'A classic canvas sneaker with a simple yet iconic design.', price: 1400, imageUrl: 'https://www.campusshoes.com/cdn/shop/files/HYPE_22G-1122_BLK_SILVER_07_7acb26ab-083d-498f-814a-c4ff6c0f5799_1024x.webp?v=1757584765'},
  //   {id: 8, name: 'Reebok Pump Fury', description: 'A basketball shoe with a unique pump system for a customized fit.', price: 900, imageUrl: 'https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/MARCH/27/Ra7uSFko_03fc7f7485824fc4ae9a7be18554895f.jpg'}
  // ];
}
