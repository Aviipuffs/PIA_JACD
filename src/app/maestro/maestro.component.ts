import { Component } from '@angular/core';

@Component({
  selector: 'app-maestro',
  templateUrl: './maestro.component.html',
  styleUrl: './maestro.component.css'
})
export class MaestroComponent {
 ListaMaestros:Maestro[]=[
    {nombre: "Juan Obregon", edad: 30, materia:"POO", activo: true, img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7i-bSacOgwyfRgTLiJ2H9hqqNRVJjdMofcg&s"},
    {nombre: "Esmeralda garcia", edad: 33, materia:"redes", activo: true, img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7i-bSacOgwyfRgTLiJ2H9hqqNRVJjdMofcg&s"},
    {nombre: "Sonia Sanchez", edad: 36, materia:"angular", activo: true, img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7i-bSacOgwyfRgTLiJ2H9hqqNRVJjdMofcg&s"},
    {nombre: "Ricardo Anaya", edad: 40, materia:"visual", activo: true, img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7i-bSacOgwyfRgTLiJ2H9hqqNRVJjdMofcg&s"},
    {nombre: "Humberto Mainez", edad: 22, materia:"C#", activo: true, img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7i-bSacOgwyfRgTLiJ2H9hqqNRVJjdMofcg&s"}
  ];
}
export interface Maestro{
  nombre:string,
  edad:number,
  materia:string,
  activo:boolean,
  img_url:string,
  
  
}
