import { Component } from '@angular/core';

@Component({
  selector: 'app-plantilla',
  templateUrl: './plantilla.component.html',
  styleUrl: './plantilla.component.css'
})
export class PlantillaComponent {
   usuario: any = {};
  mostrar:boolean = false
  submitForm(form: any){
    console.log('formulario valido, datos del usuario:', this.usuario);
    this.mostrar = !this.mostrar
  }

}
