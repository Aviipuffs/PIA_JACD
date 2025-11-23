import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ClasesComponent } from './clases/clases.component';
import { DirectiaNgIfComponent } from './directia-ng-if/directia-ng-if.component';
import { DirectivaNgSwitchComponent } from './directiva-ng-switch/directiva-ng-switch.component';
import { EnlacePropiedadesComponent } from './enlace-propiedades/enlace-propiedades.component';
import { MaestroComponent } from './maestro/maestro.component';
import { VariblesPlantillaComponent } from './varibles-plantilla/varibles-plantilla.component';
import { FormsReactivosComponent } from './forms-reactivos/forms-reactivos.component';
import { PlantillaComponent } from './plantilla/plantilla.component';
import { ValidacionesComponent } from './validaciones/validaciones.component';
import { HijoComponent } from './hijo/hijo.component';
import { PadreComponent } from './padre/padre.component';
import { Hijo2Component } from './hijo2/hijo2.component';
import { Padre2Component } from './padre2/padre2.component';
import { Hijo3Component } from './hijo3/hijo3.component';
import { Padre3Component } from './padre3/padre3.component';
import { InicioComponent } from './inicio/inicio.component';
import { HomeComponent } from './home/home.component';
import { DetailsComponent } from './details/details.component';
import { AdminComponent } from './admin/admin.component';
import { UserListComponent } from './admin/user-list/user-list.component';
import { ProductListComponent } from './admin/product-list/product-list.component';
import { Etapa4Component } from './etapa4/etapa4.component';
import { Etapa3Component } from './etapa3/etapa3.component';

@NgModule({
  declarations: [
    AppComponent,
    ClasesComponent,
    DirectiaNgIfComponent,
    DirectivaNgSwitchComponent,
    EnlacePropiedadesComponent,
    MaestroComponent,
    VariblesPlantillaComponent,
    FormsReactivosComponent,
    PlantillaComponent,
    ValidacionesComponent,
    HijoComponent,
    PadreComponent,
    Hijo2Component,
    Padre2Component,
    Hijo3Component,
    Padre3Component,
    InicioComponent,
    HomeComponent,
    DetailsComponent,
    AdminComponent,
    UserListComponent,
    ProductListComponent,
    Etapa4Component,
    Etapa3Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
