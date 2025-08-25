import { Component, DoCheck, inject } from '@angular/core';
import {CurrencyPipe} from '@angular/common';
import {AccountService} from '../../services/account-service';
import { Stock } from '../../services/stock';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-investments',
  imports: [CurrencyPipe, MatButton],
  templateUrl: './investments.html',
  styleUrl: './investments.css',
})
export class Investments implements DoCheck {
  cost: number = 0;
  value: number = 0;
  change: number = 0;
  stocks: Stock[] = [];
  length: number = 0;

  accountService: AccountService = inject(AccountService);

  ngDoCheck(): void {
    if (this.accountService.stocks.length !== this.stocks.length) {
      this.stocks = this.accountService.stocks;
    }
    if (this.cost !== this.accountService.cost || this.value !== this.accountService.value) {
      this.cost = this.accountService.cost;
      this.value = this.accountService.value;
      this.change = this.accountService.value - this.accountService.cost;
    }
  }

  sell(index: number): void {
    this.accountService.sell(index);
  }
}
