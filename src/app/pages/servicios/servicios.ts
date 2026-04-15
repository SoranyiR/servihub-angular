import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Servicio, ServiciosService } from '../../services/servicios';

@Component({
  selector: 'app-servicios',
  imports: [CommonModule, RouterLink],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css'
})
export class Servicios implements OnInit {
  servicios: Servicio[] = [];
  mensajeToast = '';
  subtituloToast = '';
  tipoToast: 'success' | 'info' = 'info';
  mostrarToast = false;

  constructor(private serviciosService: ServiciosService) {}

  ngOnInit(): void {
    this.cargarServicios();
  }

  cargarServicios(): void {
    this.servicios = this.serviciosService.obtenerServicios();
  }

  esFavorito(id: number): boolean {
    return this.serviciosService.esFavorito(id);
  }

  toggleFavorito(id: number): void {
    const agregado = this.serviciosService.toggleFavorito(id);

    this.tipoToast = agregado ? 'success' : 'info';
    this.mensajeToast = agregado ? 'Guardado en favoritos' : 'Eliminado de favoritos';
    this.subtituloToast = agregado
      ? 'El servicio se agregó correctamente a tu lista.'
      : 'El servicio se quitó correctamente de tu lista.';

    this.abrirToast();
    this.cargarServicios();
  }

  eliminarServicio(id: number): void {
    const confirmar = confirm('¿Deseas eliminar este servicio?');

    if (!confirmar) return;

    this.serviciosService.eliminarServicio(id);
    this.cargarServicios();
  }

  private abrirToast(): void {
    this.mostrarToast = true;

    setTimeout(() => {
      this.mostrarToast = false;
    }, 2600);
  }
}