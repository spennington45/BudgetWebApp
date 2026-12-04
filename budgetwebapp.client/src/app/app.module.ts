import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgChartsModule } from 'ng2-charts';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { BudgetDetailsComponent } from './components/budget-details/budget-details.component';
import { BudgetLineItemsComponent } from './components/budget-line-items/budget-line-items.component';
import { MatTableModule } from '@angular/material/table'
import { MatExpansionModule } from '@angular/material/expansion';
import { CreateBudgetDialogComponent } from './components/create-budget-dialog/create-budget-dialog.component'
import { MatDialogModule } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HeaderComponent } from './components/header/header.component';
import { LoginComponent } from './components/login/login.component';
import { AuthInterceptor } from './auth.interceptor';
import { RecurringExpensesComponent } from './components/recurring-expenses/recurring-expenses.component';
import { TransactionDetailsComponent } from './components/transaction-details/transaction-details.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { AddLookupDialogComponent } from './components/add-lookup-dialog/add-lookup-dialog.component';
import { AccountDashboardComponent } from './components/account-dashboard/account-dashboard.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { PlaidSyncErrorDialogComponent } from './components/plaid-sync-error-dialog/plaid-sync-error-dialog.component';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import { TransactionRulesComponent } from './components/transaction-rules/transaction-rules.component';
import { AddTransactionRuleDialogComponent } from './components/add-transaction-rule-dialog/add-transaction-rule-dialog.component';

@NgModule({
    declarations: [
        AppComponent,
        HomeComponent,
        BudgetDetailsComponent,
        BudgetLineItemsComponent,
        CreateBudgetDialogComponent,
        HeaderComponent,
        LoginComponent,
        RecurringExpensesComponent,
        TransactionDetailsComponent,
        AddLookupDialogComponent,
        AccountDashboardComponent,
        PlaidSyncErrorDialogComponent,
        TransactionRulesComponent,
        AddTransactionRuleDialogComponent,
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        NgChartsModule,
        AppRoutingModule,
        NgChartsModule,
        MatTableModule,
        MatExpansionModule,
        BrowserAnimationsModule,
        MatDialogModule,
        MatDatepickerModule,
        MatFormFieldModule,
        FormsModule,
        MatNativeDateModule,
        MatInputModule,
        MatSnackBarModule,
        MatIconModule,
        MatSelectModule,
        MatButtonModule,
        MatTooltipModule,
        MatProgressSpinnerModule,
        MatDividerModule,
        MatBadgeModule,
        MatCardModule,
        NgApexchartsModule,
        MatMenuModule, 
        CommonModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule
    ], providers: [
        {
            provide: HTTP_INTERCEPTORS,
            useClass: AuthInterceptor,
            multi: true
        },
        provideHttpClient(withXhr(), withInterceptorsFromDi())
    ]
})
export class AppModule { }
