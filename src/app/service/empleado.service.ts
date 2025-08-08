import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Empleado } from '../interface/empleado';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private API_EMPLEADOS = 'https://futuramaapi.com/api/characters';

  constructor(private http: HttpClient) {}

 getEmpleados(): Observable<Empleado[]> {
  return this.http.get<Empleado[]>(this.API_EMPLEADOS).pipe(
    tap(data => console.log('Datos desde servicio:', data))
  );
}

}