import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    // Ruta principal: Carga nuestro formulario de registro bajo demanda (Lazy Loading)
    path: '',
    loadComponent: () =>
      import('./features/vehicles/pages/vehicle-registration/vehicle-registration')
      .then(m => m.VehicleRegistration)
  },
  {
    // Ruta comodín: Si el usuario escribe una URL inventada, lo regresa al inicio
    path: '**',
    redirectTo: ''
  }
];
