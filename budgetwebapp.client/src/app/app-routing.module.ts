import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RecurringExpensesComponent } from './components/recurring-expenses/recurring-expenses.component';
import { BudgetDetailsComponent } from './components/budget-details/budget-details.component';
import { TransactionDetailsComponent } from './components/transaction-details/transaction-details.component';
import { AccountDashboardComponent } from './components/account-dashboard/account-dashboard.component';
import { TransactionRulesComponent } from './components/transaction-rules/transaction-rules.component';

const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'budget/:year/:month/:id',
    component: BudgetDetailsComponent,
  },
  {
    path: 'recurring-expenses',
    component: RecurringExpensesComponent
  },
  {
    path: 'budget/:year/:month/:id/transaction/:transactionId',
    component: TransactionDetailsComponent
  },
  {
    path: 'account-dashboard',
    component: AccountDashboardComponent
  },
  {
    path: 'transaction-rules',
    component: TransactionRulesComponent
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
