import { Component } from '@angular/core';
import { Productos } from '../productos';

@Component({
  selector: 'app-lista-productos',
  imports: [],
  templateUrl: './lista-productos.component.html',
  styleUrl: './lista-productos.component.css'
})
export class ListaProductosComponent {
  productos:Productos[] =[
    {id:1, nombre:"coca cola", precio:2.50, categoria:"gaseosa"},
    {id:2, nombre:"chocolate", precio:2.50, categoria:"chocolate"},
    {id:3, nombre:"galleta", precio:2.50, categoria:"galleta"},
    {id:4, nombre:"helado", precio:2.50, categoria:"n"},
    {id:5, nombre:"caramelo", precio:5.50,categoria:"j"},
    {id:6, nombre:"paleta", precio:2.50, categoria:"y"},
    {id:7, nombre:"inka cola", precio: 3.50, categoria:"l"}

  ];

}
