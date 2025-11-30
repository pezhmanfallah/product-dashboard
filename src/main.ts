import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter} from '@angular/router';
import {routes} from './app/app.routes';
import {App} from './app/app'
import {provideCharts, withDefaultRegisterables} from 'ng2-charts';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {authInterceptor} from './app/core/interceptors/auth.interceptor';

bootstrapApplication(App, {
  providers: [
    provideCharts(withDefaultRegisterables()),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
  ],
}).catch((err) => console.error(err));
