import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { StockQuote } from '../model/home.types';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  http = inject(HttpClient);
  baseUrl = 'https://finnhub.io/api/v1';
  getQuote(symbol: string) {
    const params = new HttpParams()
      .set('symbol', symbol.toUpperCase().trim())
      .set('token', environment.finnhubApiKey);
    return this.http.get<StockQuote>(`${this.baseUrl}/quote`, { params });
  }
}
