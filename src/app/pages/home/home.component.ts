import { Component } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";
import { FormularioClienteComponent } from "../../components/formulario-cliente/formulario-cliente.component";
import { ListaClientesComponent } from "../../components/lista-clientes/lista-clientes.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
