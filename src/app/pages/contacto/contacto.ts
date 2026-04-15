import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  formulario = {
    nombre: '',
    correo: '',
    mensaje: ''
  };

  mensajeError = '';
  enviado = false;

  enviarFormulario(): void {
    this.mensajeError = '';

    if (
      !this.formulario.nombre.trim() ||
      !this.formulario.correo.trim() ||
      !this.formulario.mensaje.trim()
    ) {
      this.mensajeError = 'Todos los campos son obligatorios.';
      return;
    }

    if (!this.validarCorreo(this.formulario.correo)) {
      this.mensajeError = 'Ingresa un correo electrónico válido.';
      return;
    }

    this.enviado = true;
  }

  private validarCorreo(correo: string): boolean {
    const expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresion.test(correo);
  }
}