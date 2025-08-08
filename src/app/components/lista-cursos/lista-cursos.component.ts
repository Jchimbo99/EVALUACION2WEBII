import { Component } from '@angular/core';
import { CursosService, Curso } from '../../service/cursos.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-cursos.component.html',
  styleUrls: ['./lista-cursos.component.css']
})
export class ListaCursosComponent {
  cursos: (Curso & { id: string })[] = [];

  constructor(private servicioCursos: CursosService) {}

 ngOnInit(): void {
  this.servicioCursos.getCursos().subscribe(data => {
    if (data) {
      this.cursos = Object.keys(data).map(key => ({
        id: key,
        ...(data as Record<string, any>)[key]
      }));
    } else {
      this.cursos = [];
    }
  });
}

eliminarCurso(id: string): void {
  const idNum = Number(id);
  this.servicioCursos.deleteCurso(idNum).subscribe(() => {
    this.cursos = this.cursos.filter(curso => Number(curso.id) !== idNum);
  });
}
}