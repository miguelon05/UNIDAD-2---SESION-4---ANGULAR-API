import { Component } from '@angular/core';
import { UserListComponent } from './user-list/user-list';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',  // Aquí debe estar apuntando a app.html
  styleUrls: ['./app.css'],
  imports: [UserListComponent]  // Asegúrate de importar el UserListComponent
})
export class App {
  protected readonly title = 'u2-se1';  // Puedes dejar el título como quieras
}