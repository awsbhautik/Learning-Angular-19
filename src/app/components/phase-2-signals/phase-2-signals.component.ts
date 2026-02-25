import { Component, computed, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Needed for ngModel
import { toSignal } from '@angular/core/rxjs-interop';
import { setThrowInvalidWriteToSignalError } from '@angular/core/primitives/signals';

@Component({
  selector: 'app-phase-2-signals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './phase-2-signals.component.html',
  styleUrls: ['./phase-2-signals.component.scss']
})
export class Phase2SignalsComponent implements OnInit {
  carts = signal<any[]>([]);
  count = signal(0);
  filterText = signal(''); 

  filteredCarts = computed(() => {
    const filter = this.filterText().toLowerCase();
    return this.carts().filter(product =>
      product.title.toLowerCase().includes(filter)
    );
  });

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getCarts();
  }

  increment() {
    this.count.update(c => c + 1);
  }

  getCarts() {
    this.http.get<any>('https://dummyjson.com/products')
      .subscribe(response => {
        this.carts.set(response.products);
      });
  }
  x = signal(10);
  y= signal(29);
  z = computed(()=>this.x() + this.y());
  showValue(){
    console.log(this.z());
  }
  updateValue(){
    this.x.set(20);
  }
}