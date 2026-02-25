import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-phase-1-standalone',
  imports: [CommonModule],
  templateUrl: './phase-1-standalone.component.html',
  styleUrl: './phase-1-standalone.component.scss'
})

// Not use the standalone : true 
export class Phase1StandaloneComponent implements OnInit {

  carts: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getCarts();
  }


  // Not making services as these is the first phase of the project only learning the concept of standalone components and http client module
  getCarts() {
    this.http.get<any>('https://dummyjson.com/carts')
      .subscribe(response => {
        this.carts = response.carts;
      });
  }
}