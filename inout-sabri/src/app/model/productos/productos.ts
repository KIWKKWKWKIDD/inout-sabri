import { Component } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {}
