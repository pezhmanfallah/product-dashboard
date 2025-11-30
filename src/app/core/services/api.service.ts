import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.apiBase;

  constructor(private http: HttpClient) {
  }

  private buildUrl(path: string) {
    if (!path) return this.baseUrl;
    return path.startsWith('http') ? path : `${this.baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
  }

  get<T>(path: string, params?: Record<string, any> | HttpParams): Observable<T> {
    let httpParams: HttpParams | undefined;
    if (params instanceof HttpParams) httpParams = params;
    else if (params) {
      httpParams = new HttpParams();
      Object.keys(params).forEach(k => {
        const v = params[k];
        if (v !== null && v !== undefined && v !== '') httpParams = httpParams!.set(k, v);
      });
    }
    return this.http.get<T>(this.buildUrl(path), {params: httpParams});
  }

}
