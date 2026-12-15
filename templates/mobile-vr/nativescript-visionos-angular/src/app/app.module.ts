import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule, NativeScriptRouterModule } from '@nativescript/angular';
import { AppComponent } from './app.component';
import { SpatialComponent } from './spatial/spatial.component';

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    NativeScriptModule,
    NativeScriptRouterModule.forRoot([{ path: '', component: SpatialComponent }]),
  ],
  declarations: [AppComponent, SpatialComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
