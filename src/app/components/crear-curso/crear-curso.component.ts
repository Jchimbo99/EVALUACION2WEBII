import { Component } from '@angular/core';
import { CursosService,  } from '../../service/cursos.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DuracionPipe } from '../../pipes/horas.pipe';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { Curso } from '../../interface/curso';


@Component({
  selector: 'app-crear-curso',
  standalone: true,
  imports: [ReactiveFormsModule, DuracionPipe, UpperCasePipe,CommonModule],
  templateUrl: './crear-curso.component.html',
  styleUrls: ['./crear-curso.component.css']
})
export class CrearCursoComponent {
  cursoForm: FormGroup;
registroForm: any;
enviado=false


  constructor(private cursosService: CursosService, private router: Router, private fb: FormBuilder) {
    this.cursoForm = this.fb.group({
      nombreCurso: ['', Validators.required],
      descripcion: ['', Validators.required],
      duracion: ['', [Validators.required, Validators.min(1)]],
      instructor: ['', Validators.required],
      fechaInicio: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(0)]]
    });
  }

  guardarCurso() {
    if (this.cursoForm.invalid) {
      this.cursoForm.markAllAsTouched();
      return;
    }

    const nuevoCurso: Curso = this.cursoForm.value;

    this.cursosService.postCurso(nuevoCurso).subscribe(() => {
      alert('¡Curso guardado correctamente!');
      this.enviado = true;
      this.cursoForm.reset();
    });
  }

  get duracionValue() {
    return this.cursoForm.get('duracion')?.value;
  }

  get nombreValue() {
    return this.cursoForm.get('nombre')?.value;
  }
}
