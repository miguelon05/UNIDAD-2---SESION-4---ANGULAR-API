import { Component, OnInit } from '@angular/core';
import { ConfigService, User } from '../config';  // Asegúrate de que la ruta sea correcta
import { CommonModule } from '@angular/common';  // Importa CommonModule

@Component({
  selector: 'app-user-list',
  standalone: true,
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css'],
  imports: [CommonModule]  // Asegúrate de incluir CommonModule aquí
})
export class UserListComponent implements OnInit {
  users: User[] = [];  // Array donde se guardarán los usuarios

  constructor(private configService: ConfigService) {}

  ngOnInit(): void {
    this.configService.getUsers().subscribe((data: User[]) => {
      this.users = data;  // Asignamos los usuarios obtenidos de la API a la variable 'users'
    });
  }
}
