import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../api-service';

@Component({
  selector: 'app-product-page',
  imports: [],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {

  singleproduct: any = {};

  id: any;

  constructor(
    private api: ApiService,
    private ar: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.id = this.ar.snapshot.params['id'];

    this.api.getProductDetails(this.id).subscribe((res: any) => {

      this.singleproduct = res;

      this.cdr.detectChanges();

    });
  }
}