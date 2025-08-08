import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Curso {
  nombreCurso: string;
  descripcion: string;
  duracion: number;
  instructor: string;
  fechaInicio: string;
  precio: number;
}

@Injectable({
  providedIn: 'root'
})
export class CursosService {
  private API_URL = 'http://localhost:3000/cursos';

  constructor(private http: HttpClient) {}

  getCursos(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.API_URL);
  }

  postCurso(curso: Curso): Observable<Curso> {
    return this.http.post<Curso>(this.API_URL, curso);
  }

  deleteCurso(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
