import { Component } from '@angular/core';
import { CursosService } from '../../service/cursos.service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-formulario-curso',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-curso.component.html',
  styleUrls: ['./formulario-curso.component.css'],
  providers: [CursosService]
})
export class FormularioCursoComponent {
  nombreCurso: string = '';
  descripcion: string = '';
  duracion: number | null = null;
  instructor: string = '';
  fechaInicio: string = '';
  precio: number | null = null;

  constructor(private servicioCursos: CursosService) {}

  guardarCurso(formulario: NgForm) {
    if (formulario.valid) {
      this.servicioCursos.postCurso(formulario.value).subscribe({
        next: () => {
          alert('Curso guardado correctamente');
          formulario.resetForm();
        },
        error: (error) => {
          console.error('Error al guardar curso:', error);
        }
      });
    }
  }
}
