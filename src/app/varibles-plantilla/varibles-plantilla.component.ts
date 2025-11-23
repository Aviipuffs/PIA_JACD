import { Component } from '@angular/core';

@Component({
  selector: 'app-varibles-plantilla',
  templateUrl: './varibles-plantilla.component.html',
  styleUrl: './varibles-plantilla.component.css'
})
export class VariblesPlantillaComponent {
  datos:string = ""
  MostrarDatos(nombre:string, apellido:string, correo:string, telefono:string){
  this.datos = "Nombre: " + nombre + "\nApellido: " + apellido + "\nCorreo: " + correo + "\nTelefono: " + telefono
}
}