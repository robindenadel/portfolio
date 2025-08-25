import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { AccountService } from './services/account-service';
import { CurrencyPipe } from '@angular/common';
import { Investments } from './components/investments/investments';
import { Stocks } from './components/stocks/stocks';
import { Stock } from './services/stock';
import { StocksService } from './services/stocks-service';
import { Ticker } from './components/ticker/ticker';

@Component({
  selector: 'app-root',
  imports: [MatIconModule, MatCardModule, CurrencyPipe, Investments, Stocks, Ticker],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  accountService: AccountService = inject(AccountService);
  stocksService: StocksService = inject(StocksService);

  refresh: boolean = false;
  stocks: Stock[] = [];
  interval: any;

  ngOnInit(): void {
    this.load();
    this.interval = setInterval(() => {
      if (this.refresh) {
        this.load();
      }
    }, 15000);
  }

  reset() {
    this.accountService.reset();
  }

  private load() {
    this.stocksService.getStocks().then((stocks) => {
      this.stocks = stocks.map((stock) => ({ ...stock, cost: 0 }));
    });
  }

  toggleRefresh() {
    this.refresh = !this.refresh;
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }
}
