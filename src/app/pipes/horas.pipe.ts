
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duracion',
  standalone:true
})
export class DuracionPipe implements PipeTransform {
  transform(valor: number | string): string {
    const n = Number(valor);
    if (isNaN(n)) return '';

    return n === 1 ? '1 hora' : `${n} horas`;
  }
}
