import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products.service';

@Component({
  selector: 'app-popular',
  templateUrl: './popular.component.html',
  styleUrls: ['./popular.component.css']
})
export class PopularComponent implements OnInit {
  products: any[] = [];

  constructor(private productsService: ProductsService) { }

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res: any) => {
        this.products = (res.cars || [])
          .slice(0, 16) // جلب أول 16 عناصر فقط
          .map((car: any) => ({
            ...car,
            image: car.image || 'assets/images/cars/cars.png',
            passengers: car.passengers || 4,
            doors: car.doors || 2,
            gear: car.gear || 'Auto',
            ac: car.ac || 'Air Conditioning',
            rating: car.rating || 4.8,
            reviews: car.reviews || '2.4k'
          }));
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    });
  }
}