import {NgModule, Optional, SkipSelf} from '@angular/core';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {HttpLoggerInterceptor} from './interceptors/http-logger.interceptor';
import {ApiService} from './services/api.service';
import {ErrorHandlerService} from './services/error-handler.service';

@NgModule({
  providers: [
    ApiService,
    ErrorHandlerService,
    {provide: HTTP_INTERCEPTORS, useClass: HttpLoggerInterceptor, multi: true}
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule?: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import only in AppModule.');
    }
  }
}
