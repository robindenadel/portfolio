import { inject, Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { AccountService } from './account-service';
import { ConfigService } from './config-service';
import { Stock } from './stock';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Interceptor implements HttpInterceptor {
  accountService: AccountService = inject(AccountService);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const request = req.clone();
    request.headers.append('Accept', 'application/json');
    return next.handle(request).pipe(
      tap((event) => {
        if (event instanceof HttpResponse && event.url === ConfigService.get('api')) {
          const stocks = event.body as Stock[];
          // const symbols = this.accountService.stocks.map((stock) => stock.symbol);
          stocks.forEach((stock) => {
            this.accountService.stocks.forEach((item) => {
              if (stock.symbol === item.symbol) {
                item.price = stock.price;
                item.change = (stock.price * 100 - item.cost * 100) / 100;
              }
            });
          });
          this.accountService.calculateValue();
        }
      }),
    );
  }
}
