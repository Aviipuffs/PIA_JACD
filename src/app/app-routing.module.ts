import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsReactivosComponent } from './forms-reactivos/forms-reactivos.component';
import { HijoComponent } from './hijo/hijo.component';
import { PadreComponent } from './padre/padre.component';
import { Hijo2Component } from './hijo2/hijo2.component';
import { Padre2Component } from './padre2/padre2.component';
import { PlantillaComponent } from './plantilla/plantilla.component';
import { ValidacionesComponent } from './validaciones/validaciones.component';
import { InicioComponent } from './inicio/inicio.component';
import { Hijo3Component } from './hijo3/hijo3.component';
import { Padre3Component } from './padre3/padre3.component';
import { HomeComponent } from './home/home.component';
import { DetailsComponent } from './details/details.component';
import { AdminComponent } from './admin/admin.component';
import { UserListComponent } from './admin/user-list/user-list.component';
import { ProductListComponent } from './admin/product-list/product-list.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'details/:id', component: DetailsComponent },
  { path: 'admin', component: AdminComponent, children: [
    { path: 'users', component: UserListComponent },
    { path: 'products', component: ProductListComponent }
    ]
  },
  { path: 'inicio', component: InicioComponent},
  { path: 'formulario', component: PlantillaComponent},
  { path: 'reactivos', component: FormsReactivosComponent},
  { path: 'validaciones', component: ValidacionesComponent},
  { path: 'padre', component: PadreComponent},
  { path: 'padre2', component: Padre2Component},
  { path: 'hijo', component: HijoComponent},
  { path: 'hijo2', component: Hijo2Component},
  { path: 'padre3', component: Padre3Component},
  { path: 'hijo3', component: Hijo3Component},
  { path: '', redirectTo: '/formulario', pathMatch: 'full'}, // Ruta inicial
  { path: '**', redirectTo: '/formulario'} // Si no existe la ruta
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
