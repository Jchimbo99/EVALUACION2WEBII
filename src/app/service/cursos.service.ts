import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Curso } from '../interface/curso';


@Injectable({
  providedIn: 'root'
})
export class CursosService {

  private API_URL = 'http://localhost:3000/cursos';

  constructor(private http: HttpClient) { }

  getCursos(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.API_URL);
  }

  postCurso(curso: Curso): Observable<Curso> {
    return this.http.post<Curso>(this.API_URL, curso);
  }

  getCursoById(id: string): Observable<Curso> {
    return this.http.get<Curso>(`${this.API_URL}/${id}`);
  }

  deleteCurso(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  putCurso(id: string, curso: Curso): Observable<Curso> {
    return this.http.put<Curso>(`${this.API_URL}/${id}`, curso);
  }
}
