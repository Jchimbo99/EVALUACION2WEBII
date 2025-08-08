import { Routes } from '@angular/router';

import { ListaCursosComponent } from './components/lista-cursos/lista-cursos.component';

import { LoginComponent } from './components/login/login.component';

import { FormularioCursoComponent } from './components/formulario-curso/formulario-curso.component';
import { RegistroUsuarioComponent } from './components/registro-usuario/registro-usuario.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'cursos', component: ListaCursosComponent },

    {
        path: 'crear', component: FormularioCursoComponent
    },
    {path:'registro', component:RegistroUsuarioComponent},

    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: '**', redirectTo: '/login' }
];
