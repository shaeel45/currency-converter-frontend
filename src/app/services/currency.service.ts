import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment.prod';

@Injectable({ providedIn: 'root' })
export class CurrencyService {
  private apiUrl = environment.currencyApi;

  constructor(private http: HttpClient) {}

  convertCurrency(from: string, to: string, amount: number): Observable<any> {
    return this.http.get(`${this.apiUrl}?from=${from}&to=${to}&amount=${amount}`);
  }
}
