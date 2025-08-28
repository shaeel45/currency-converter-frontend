import { Component, OnInit, ViewChild } from '@angular/core';
import { CurrencyService } from '../../services/currency.service';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { FormControl } from '@angular/forms';
import { CurrencyHistoryComponent } from '../currency-history/currency-history.component';
@Component({
  selector: 'app-currency-conventer',
  templateUrl: './currency-conventer.component.html',
  styleUrls: ['./currency-conventer.component.scss'],
})
export class CurrencyConventerComponent implements OnInit {
  fromCurrency = 'USD';
  toCurrency = 'CZK';
  searchControl: any = new FormControl('');
  private destroy$ = new Subject<void>();
  @ViewChild('historyComp') historyComp!: CurrencyHistoryComponent;

  amount: number = 1;
  result: number | null = null;
  loading = false;
  currencies = [
    { code: 'EUR', name: 'Euro' },
    { code: 'USD', name: 'US Dollar' },
    { code: 'JPY', name: 'Japanese Yen' },
    { code: 'BGN', name: 'Bulgarian Lev' },
    { code: 'CZK', name: 'Czech Republic Koruna' },
    { code: 'DKK', name: 'Danish Krone' },
    { code: 'GBP', name: 'British Pound Sterling' },
    { code: 'HUF', name: 'Hungarian Forint' },
    { code: 'PLN', name: 'Polish Zloty' },
    { code: 'RON', name: 'Romanian Leu' },
    { code: 'SEK', name: 'Swedish Krona' },
    { code: 'CHF', name: 'Swiss Franc' },
    { code: 'ISK', name: 'Icelandic Króna' },
    { code: 'NOK', name: 'Norwegian Krone' },
    { code: 'HRK', name: 'Croatian Kuna' },
    { code: 'RUB', name: 'Russian Ruble' },
    { code: 'TRY', name: 'Turkish Lira' },
    { code: 'AUD', name: 'Australian Dollar' },
    { code: 'BRL', name: 'Brazilian Real' },
    { code: 'CAD', name: 'Canadian Dollar' },
    { code: 'CNY', name: 'Chinese Yuan' },
    { code: 'HKD', name: 'Hong Kong Dollar' },
    { code: 'IDR', name: 'Indonesian Rupiah' },
    { code: 'ILS', name: 'Israeli New Sheqel' },
    { code: 'INR', name: 'Indian Rupee' },
    { code: 'KRW', name: 'South Korean Won' },
    { code: 'MXN', name: 'Mexican Peso' },
    { code: 'MYR', name: 'Malaysian Ringgit' },
    { code: 'NZD', name: 'New Zealand Dollar' },
    { code: 'PHP', name: 'Philippine Peso' },
    { code: 'SGD', name: 'Singapore Dollar' },
    { code: 'THB', name: 'Thai Baht' },
    { code: 'ZAR', name: 'South African Rand' },
  ];

  constructor(private currencyService: CurrencyService) {}

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe((value: any) => {
        if (value) {
          this.convert();
        }
      });
  }

  limitInput(event: any) {
    const value = event.target.value;
    if (value.length > 15) {
      event.target.value = value.slice(0, 15);
      this.searchControl.setValue(event.target.value);
    }
  }

  convert(): void {
    if (this.loading) {
    return;
    }
    try {
      const rawAmount = this.searchControl.value;
      const amount = parseFloat(rawAmount);

      if (isNaN(amount) || amount <= 0) {
        this.result = 0;
        return;
      }

      this.loading = true;

      this.currencyService
        .convertCurrency(this.fromCurrency, this.toCurrency, amount)
        .subscribe(
          (res: any) => {
            this.result = res.converted;
            this.saveHistory(res);
            this.loading = false;
          },
          () => {
            this.loading = false;
            this.result = 0;
          }
        );
    } catch (error) {
      console.error('Conversion error:', error);
      this.loading = false;
      this.result = 0;
    }
  }

  saveHistory(conversion: any) {
    let history = JSON.parse(localStorage.getItem('conversionHistory') || '[]');
    history.push({ ...conversion, date: new Date().toLocaleString() });
    localStorage.setItem('conversionHistory', JSON.stringify(history));
    this.historyComp.loadHistory();
  }

  setFromCurrency(code: string): void {
    this.fromCurrency = code;
    if (this.searchControl.value) {
      this.convert();
    }
  }

  setToCurrency(code: string): void {
    this.toCurrency = code;
    if (this.searchControl.value) {
      this.convert();
    }
  }

  onCurrencyChange() {
    if (this.searchControl.value) {
      this.convert();
    }
  }
}
