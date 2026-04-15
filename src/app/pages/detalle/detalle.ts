import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Servicio, ServiciosService } from '../../services/servicios';

@Component({
  selector: 'app-detalle',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class Detalle implements OnInit {
  servicio?: Servicio;
  mensajeToast = '';
  subtituloToast = '';
  tipoToast: 'success' | 'info' = 'info';
  mostrarToast = false;

  constructor(
    private route: ActivatedRoute,
    private serviciosService: ServiciosService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.servicio = this.serviciosService.obtenerServicioPorId(id);
    }
  }

  toggleFavorito(): void {
    if (!this.servicio) return;

    const agregado = this.serviciosService.toggleFavorito(this.servicio.id);

    this.tipoToast = agregado ? 'success' : 'info';
    this.mensajeToast = agregado ? 'Guardado en favoritos' : 'Eliminado de favoritos';
    this.subtituloToast = agregado
      ? 'El servicio se agregó correctamente a tu lista.'
      : 'El servicio se quitó correctamente de tu lista.';

    this.abrirToast();
  }

  esFavorito(id: number): boolean {
    return this.serviciosService.esFavorito(id);
  }

  private abrirToast(): void {
    this.mostrarToast = true;

    setTimeout(() => {
      this.mostrarToast = false;
    }, 2600);
  }
}