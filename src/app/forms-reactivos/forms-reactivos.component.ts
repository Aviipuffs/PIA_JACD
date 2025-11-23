import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-forms-reactivos',
  templateUrl: './forms-reactivos.component.html',
  styleUrl: './forms-reactivos.component.css'
})
export class FormsReactivosComponent {
  registroForm: FormGroup;
  MostrarDatos: boolean = false;
  constructor(private formBuilder:FormBuilder) {
    this.registroForm = this.formBuilder.group({
      nombre: ['', Validators.required],
      email: ['',Validators.required],
      password: ['', Validators.required],
      fecha: ['', [Validators.required, Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)]],
    });
  }
   
  onSubmit() {
    if (this.registroForm && this.registroForm.valid){
      console.log('Formulario válido. Datos:');
      console.log('Nombre:', this.registroForm.value.nombre);
      console.log('Correo Eletrónico:', this.registroForm.value.email);
      console.log('Contraseña:', this.registroForm.value.password);
      this.MostrarDatos = true;
    } else {
      console.error('Formulario inválido. Por favor, completa todos los campos correctamente.');
    }
  }
  }
