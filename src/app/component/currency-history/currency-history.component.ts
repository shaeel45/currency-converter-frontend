import { Component, Input, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-currency-history',
  templateUrl: './currency-history.component.html',
  styleUrls: ['./currency-history.component.scss'],
})
export class CurrencyHistoryComponent implements OnInit {
  history: { conversion: string; rate: number; date: string }[] = [];
  displayedColumns: string[] = ['conversion', 'rate', 'date'];

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory() {
    this.history = JSON.parse(
      localStorage.getItem('conversionHistory') || '[]'
    );
  }
}
