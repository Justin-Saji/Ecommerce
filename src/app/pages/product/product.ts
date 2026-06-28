import { Component, OnInit } from '@angular/core';
import { Card } from "../../ui/card/card";
import { ApiService } from '../../api-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {

  data: any[] = [];

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.api.getAllProducts().subscribe((res: any) => {
      this.data = res.products;
      console.log(this.data);
    });
  }

}