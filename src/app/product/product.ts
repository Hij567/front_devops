import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html'
})
export class ProductComponent implements OnInit {

  product: Product = { nom: '', prix: 0 };
  products: Product[] = [];

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.load();
  }

  add() {
    this.service.add(this.product).subscribe(() => {
      this.load();
      this.product = { nom: '', prix: 0 };
    });
  }

  load() {
    this.service.getAll().subscribe(data => this.products = data);
  }

  remove(id: number) {
    this.service.delete(id).subscribe(() => this.load());
  }
}
