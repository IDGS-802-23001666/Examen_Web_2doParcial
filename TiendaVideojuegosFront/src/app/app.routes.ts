import { Routes } from '@angular/router';
import { Inicio } from './componentes/inicio/inicio';
import { ListadoProductosComponent } from './componentes/listado-productos/listado-productos';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'productos', component: ListadoProductosComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
