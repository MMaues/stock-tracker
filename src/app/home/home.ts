import { Component, inject, OnDestroy, OnInit, signal, computed } from '@angular/core';
import { CurrencyPipe, NgClass } from '@angular/common';
import { Validators, FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { HomeService } from '../services/home.service';
import { StockQuote, Stocks } from '../model/home.types';
import { catchError } from 'rxjs';


@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, CurrencyPipe, NgClass],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  newQuote = false
  quoteForm = new FormGroup({
    ticker: new FormControl('', Validators.required),
    name: new FormControl('', Validators.required),
    quantity: new FormControl(0, Validators.required),
    midprice: new FormControl(0, Validators.required),
  });
  homeService = inject(HomeService)
  totalBalance = computed(() =>
    this.stocksItems().reduce((sum, item) => sum + item.balance, 0)
  );
  tickers: string[] = [];
  stocksItems = signal<Array<Stocks>>([]);
  stocksArray = <Array<Stocks>>([]);
  quotesItems = signal<Array<StockQuote>>([]);
  quotesArray = <Array<StockQuote>>([]);

  changeFormStatus() {
    this.newQuote = !this.newQuote
  }

  onSubmitQuote() {
    if (this.quoteForm.value.ticker != null) {
      this.tickers.push(this.quoteForm.value.ticker)
      this.updateData()
    }
  }

  updateData() {
    const name = this.quoteForm.value.name ?? '';
    const quantity = Number(this.quoteForm.value.quantity ?? 0);
    const midprice = Number(this.quoteForm.value.midprice ?? 0);
    this.stocksItems.set([]);

    this.tickers.forEach((symbol) => {
      this.homeService.getQuote(symbol).pipe(
        catchError((err) => { console.log(err); throw err; })
      ).subscribe((quotes) => {
        if (!quotes) return;

        const stockObject: Stocks = {
          ticker: symbol.toUpperCase(),
          name,
          quantity,
          midprice,
          price: quotes.c,
          change: quotes.dp,
          balance: quotes.c * quantity - quantity * midprice,
        };
        this.stocksItems.update(curr => {
          const without = curr.filter(s => s.ticker !== stockObject.ticker);
          return [...without, stockObject];
        });
      });
    });
  }



  ngOnInit(): void {
    setInterval(() => {
      this.updateData()
    }, 60000);
  }



  ngOnDestroy(): void {

  }
}