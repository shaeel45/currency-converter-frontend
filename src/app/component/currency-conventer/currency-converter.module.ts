import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyConventerComponent } from './currency-conventer.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { CurrencyHistoryModule } from '../currency-history/currency-history.module';

const routes: Routes = [{ path: '', component: CurrencyConventerComponent }];

@NgModule({
  declarations: [CurrencyConventerComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    RouterModule.forChild(routes),
    CurrencyHistoryModule,
  ],
})
export class CurrencyConventerModule {}
