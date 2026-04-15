import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiciosService } from '../../services/servicios';

@Component({
  selector: 'app-crear',
  imports: [CommonModule, FormsModule],
  templateUrl: './crear.html',
  styleUrl: './crear.css'
})
export class Crear {
  formulario = {
    nombre: '',
    imagen: '',
    categoria: '',
    descripcion: '',
    descripcionCompleta: ''
  };

  mensajeError = '';
  mensajeExito = '';

  constructor(
    private serviciosService: ServiciosService,
    private router: Router
  ) {}

  crearServicio(): void {
    this.mensajeError = '';
    this.mensajeExito = '';

    if (
      !this.formulario.nombre.trim() ||
      !this.formulario.imagen.trim() ||
      !this.formulario.categoria.trim() ||
      !this.formulario.descripcion.trim()
    ) {
      this.mensajeError = 'Debes completar todos los campos obligatorios.';
      return;
    }

    this.serviciosService.crearServicio({
      nombre: this.formulario.nombre.trim(),
      imagen: this.formulario.imagen.trim(),
      categoria: this.formulario.categoria.trim(),
      descripcion: this.formulario.descripcion.trim(),
      descripcionCompleta: this.formulario.descripcionCompleta.trim() || this.formulario.descripcion.trim()
    });

    this.mensajeExito = 'Servicio creado correctamente. Será visible en el catálogo.';

    this.formulario = {
      nombre: '',
      imagen: '',
      categoria: '',
      descripcion: '',
      descripcionCompleta: ''
    };

    setTimeout(() => {
      this.router.navigate(['/servicios']);
    }, 1500);
  }
}