import { Component, OnInit } from '@angular/core';
import { CursosService } from '../../service/cursos.service'; 
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Curso } from '../../interface/curso';

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-cursos.component.html',
  styleUrls: ['./lista-cursos.component.css']
})
export class ListaCursosComponent implements OnInit {
  cursos: Curso[] = [];

  constructor(private cursosServicio: CursosService) {}

  ngOnInit(): void {
    this.cargarCursos();
  }

  cargarCursos() {
    this.cursosServicio.getCursos().subscribe(data => {
      this.cursos = data;
    });
  }

  eliminarCurso(id: string) {
    this.cursosServicio.deleteCurso(id).subscribe(() => {
      this.cargarCursos(); 
    });
  }
}
