import { Component } from '@angular/core';

@Component({
  selector: 'app-maestro',
  templateUrl: './maestro.component.html',
  styleUrl: './maestro.component.css'
})
export class MaestroComponent {
 ListaMaestros:Maestro[]=[
  {nombre: "María López", edad: 28, materia:"Bases de Datos", activo: true, img_url: "https://www.cinconoticias.com/wp-content/uploads/tipos-de-profesores.1.jpg"},
  {nombre: "Carlos Méndez", edad: 35, materia:"Desarrollo Web", activo: true, img_url: "https://www.cinconoticias.com/wp-content/uploads/tipos-de-profesores.1.jpg"},
  {nombre: "Ana Villalobos", edad: 31, materia:"Inteligencia Artificial", activo: true, img_url: "https://www.cinconoticias.com/wp-content/uploads/tipos-de-profesores.1.jpg"},
  {nombre: "Fernando Ríos", edad: 42, materia:"Ciberseguridad", activo: true, img_url: "https://www.cinconoticias.com/wp-content/uploads/tipos-de-profesores.1.jpg"},
  {nombre: "Patricia Duarte", edad: 27, materia:"Programación Móvil", activo: true, img_url: "https://www.cinconoticias.com/wp-content/uploads/tipos-de-profesores.1.jpg"}
  ];
}
export interface Maestro{
  nombre:string,
  edad:number,
  materia:string,
  activo:boolean,
  img_url:string,
  
  
}
