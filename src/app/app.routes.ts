import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { RegistroUsuarioComponent } from './components/registro-usuario/registro-usuario.component';
import { CrearCursoComponent } from './components/crear-curso/crear-curso.component';

import { ListaCursosComponent } from './components/lista-cursos/lista-cursos.component';  
import { ActualizarCursoComponent } from './components/actualizar-curso/actualizar-curso.component';

import { autenticaGuard } from './guards/autentica.guard';
import { registroUsuarioGuard } from './guards/registro-usuario.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroUsuarioComponent, canDeactivate: [registroUsuarioGuard] },

 
  { path: 'cursos', component: ListaCursosComponent, canActivate: [autenticaGuard] },

  
  { path: 'crear', component: CrearCursoComponent, canActivate: [autenticaGuard] },


  { path: 'curso/:id', component: ActualizarCursoComponent, canActivate: [autenticaGuard] },

  { path: '', redirectTo: '/cursos', pathMatch: 'full' },
  { path: '**', redirectTo: '/cursos' }
];
