import { Component } from '@angular/core';
import { CursosService } from '../../service/cursos.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-actualizar-curso',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './actualizar-curso.component.html',
  styleUrls: ['./actualizar-curso.component.css']
})
export class ActualizarCursoComponent {

  id: string = '';
  curso: any = {
    nombreCurso: '',
    descripcion: '',
    duracion: 0,
    precio: 0,
    instructor: '',
    fechaInicio: ''
  };

  constructor(
    private cursosServicio: CursosService,
    private router: Router,
    private ruta: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.ruta.params.subscribe(params => {
      this.id = params['id'];
      this.cursosServicio.getCursoById(this.id).subscribe((curso: any) => {
        this.curso = curso;
      });
    });
  }

  editarCurso(formulario: any): void {
    if (formulario.valid) {
      const cursoActualizado = { ...this.curso, id: this.id };
      this.cursosServicio.putCurso(this.id, cursoActualizado).subscribe(() => {
        this.router.navigate(['/cursos']);
      });
    }
  }
}
