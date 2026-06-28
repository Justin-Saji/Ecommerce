import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../../api-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-page',
  imports: [],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {
  singleproduct:any;
  id:any;
  constructor(private api:ApiService,private cdr:ChangeDetectorRef,private ar:ActivatedRoute) {}
  ngOnInit(){
    this.id = this.ar.snapshot.params['id'];
    this.api.getProductDetails(this.id).subscribe((res :any)=>{
      this.singleproduct = res;
      this.cdr.detectChanges();
    })
  }
}
