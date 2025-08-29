import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyHistoryComponent } from './currency-history.component';
import { MatTableModule } from '@angular/material/table';

@NgModule({
  declarations: [CurrencyHistoryComponent],
  imports: [CommonModule, MatTableModule],
  exports: [CurrencyHistoryComponent],
})
export class CurrencyHistoryModule {}
