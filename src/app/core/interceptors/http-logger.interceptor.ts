import {Injectable} from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import {Observable, tap} from 'rxjs';

@Injectable()
export class HttpLoggerInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const started = Date.now();
    console.debug('[HTTP] Request:', req.method, req.urlWithParams);
    return next.handle(req).pipe(
      tap({
        next: (event) => {
          if (event instanceof HttpResponse) {
            const elapsed = Date.now() - started;
            console.debug(`[HTTP] Response from ${req.urlWithParams} status=${event.status} time=${elapsed}ms`);
          }
        },
        error: (err) => {
          console.error('[HTTP] Error', err);
        }
      })
    );
  }
}
