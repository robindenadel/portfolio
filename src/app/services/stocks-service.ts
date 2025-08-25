import { Injectable } from '@angular/core';
import { ConfigService } from './config-service';
import { StockApi } from './stock';

@Injectable({
  providedIn: 'root',
})
export class StocksService {
  async getStocks(): Promise<StockApi[]> {
    const data = await fetch(ConfigService.get('api'));
    return await data.json();
  }
}
