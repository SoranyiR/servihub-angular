import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Servicios } from './pages/servicios/servicios';
import { Detalle } from './pages/detalle/detalle';
import { Favoritos } from './pages/favoritos/favoritos';
import { Crear } from './pages/crear/crear';
import { Contacto } from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'servicios', component: Servicios },
  { path: 'detalle/:id', component: Detalle },
  { path: 'favoritos', component: Favoritos },
  { path: 'crear', component: Crear },
  { path: 'contacto', component: Contacto },
  { path: '**', redirectTo: '' }
];