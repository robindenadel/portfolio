import { Component, inject, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Stock } from '../../services/stock';
import { AccountService } from '../../services/account-service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-stocks',
  imports: [MatTableModule, MatButtonModule, CurrencyPipe],
  templateUrl: './stocks.html',
  styleUrl: './stocks.css',
})
export class Stocks {
  @Input() stocks: Stock[] = [];
  accountService = inject(AccountService);

  displayedColumns: string[] = ['symbol', 'name', 'price', 'change', 'action'];

  buy(stock: Stock) {
    this.accountService.purchase(stock);
  }

  protected readonly indexedDB = indexedDB;
}
