import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AnonymousSubject } from 'rxjs/internal/Subject';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) {}
  getAllProducts(){
    return this.http.get('https://fakestoreapi.com/products');
  }
  getProductDetails(id:any)
  {
    return this.http.get(`https://fakestoreapi.com/products/${id}`);
  }
}
