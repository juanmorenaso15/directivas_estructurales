import { Component } from '@angular/core';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {
  estado: string = 'pendiente'; 
  
  elementos: string[] = [];

  cargarDatos() {
    this.estado = 'cargando';

    setTimeout(() => {
      this.elementos = ['Cumbia', 'Mapale', 'Pasillo', 'Bambuco', 'Abosado'];
      this.estado = 'exito';
    }, 2000);
  }

  borrarDatos() {
    this.elementos = [];
    this.estado = 'pendiente';
  }
}
