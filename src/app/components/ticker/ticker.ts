import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { animate, style, transition, trigger } from '@angular/animations';
import { Stock } from '../../services/stock';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-ticker',
  imports: [MatIconModule, CurrencyPipe],
  templateUrl: './ticker.html',
  styleUrl: './ticker.css',
  animations: [
    trigger('slideOut', [
      transition(':leave', [
        style({
          marginLeft: 0,
          opacity: 1,
        }),
        animate(
          '1000ms ease-in-out',
          style({
            marginLeft: '-324px',
            opacity: 0,
          }),
        ),
      ]),
    ]),
  ],
})
export class Ticker implements OnInit, OnChanges {
  @Input('stocks') _stocks: Stock[] = [];
  stocks: Stock[] = [];
  interval: number = 10;
  page: number = 1;

  ngOnInit(): void {
    this.interval = setInterval(() => {
      this.nextStock();
    }, 3000);
  }
  private nextStock(): void {
    this.stocks.splice(0, 1);
  }
  ngOnChanges(): void {
    if (this._stocks.length && this.stocks.length < 30) {
      if (this.page * 100 > this._stocks.length) {
        this.page = 0;
      }
      let additions = this._stocks.slice(this.page * 100, (this.page + 1) * 100);
      this.stocks.push(...additions);
      this.page++;
    }
  }
}
