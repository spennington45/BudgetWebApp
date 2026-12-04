import { Component, OnInit } from '@angular/core';
import { TransactionRuleService } from '../../services/transaction-rule.service.service';
import { AuthService } from '../../services/auth.service';
import { Category, TransactionRule } from '../../models';
import { MatDialog } from '@angular/material/dialog';
import { AddTransactionRuleDialogComponent }
  from '../add-transaction-rule-dialog/add-transaction-rule-dialog.component';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-transaction-rules',
  standalone: false,
  templateUrl: './transaction-rules.component.html',
  styleUrl: './transaction-rules.component.css',
})
export class TransactionRulesComponent implements OnInit {

  transactionRules: TransactionRule[] = [];
  filteredRules: TransactionRule[] = [];
  categories: Category[] = [];

  searchText = '';
  loading = false;

  constructor(
    private transactionRuleService: TransactionRuleService,
    private authService: AuthService,
    private dialog: MatDialog,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    this.authService.currentUser$
      .subscribe(user => {
        if (!user) {
          return;
        }
        this.loadCategories();
        this.loadRules(user.userId);
        this.loading = false;
      });
  }

  loadRules(userId: number): void {
    this.loading = true;
    this.transactionRuleService
      .getTransactionRulesByUserId(userId)
      .subscribe({
        next: rules => {
          this.transactionRules = rules;
          this.filteredRules = [...rules];
          this.loading = false;

          console.log(this.loading); // TODO Figure out how to make this update!?
          this.transactionRules = [...this.transactionRules];
          console.log(this.transactionRules)
        },
        error: err => {
          console.error(
            'Failed loading transaction rules',
            err
          );
          this.loading = false;
        }
      });
  }

  applyFilter(): void {
    const search = this.searchText.toLowerCase();
    this.filteredRules = this.transactionRules.filter(rule =>
      rule.matchValue.toLowerCase().includes(search)
    );
  }

  toggleEnabled(rule: TransactionRule): void {
    this.transactionRuleService
      .updateTransactionRule(rule)
      .subscribe({
        error: err =>
          console.error(
            'Failed updating rule',
            err
          )
      });
  }

  deleteRule(rule: TransactionRule): void {
    if (!confirm(
      `Delete rule for "${rule.matchValue}"?`
    )) {
      return;
    }

    this.transactionRuleService
      .deleteTransactionRule(rule.transactionRuleId)
      .subscribe({
        next: () => {
          this.transactionRules =
            this.transactionRules.filter(
              x => x.transactionRuleId !== rule.transactionRuleId
            );
          this.applyFilter();
        },
        error: err =>
          console.error(
            'Failed deleting rule',
            err
          )
      });
  }

  addRule(): void {
    this.authService.currentUser$
      .subscribe(user => {
        if (!user) {
          return;
        }

        const dialogRef = this.dialog.open(
          AddTransactionRuleDialogComponent,
          {
            width: '500px',
            data: {
              userId: user.userId
            }
          });

        dialogRef.afterClosed()
          .subscribe(rule => {

            if (!rule) {
              return;
            }

            this.transactionRuleService
              .addTransactionRule(rule)
              .subscribe({
                next: () => {
                  this.loadRules(user.userId);
                },
                error: err => {
                  console.error(
                    'Failed creating rule',
                    err
                  );
                }
              });
          });
      });
  }

  editRule(rule: TransactionRule): void {
    console.log(
      'Open Edit Rule Dialog',
      rule
    );
  }

  getCategoryName(categoryId: number): string {
    const category = this.categories.find(
      x => x.categoryId === categoryId
    );

    return category?.categoryName ?? 'Unknown';
  }

  private loadCategories(): void {

    this.categoryService
      .getAllCategories()
      .subscribe({
        next: categories => {
          this.categories = categories;
        },
        error: err => {
          console.error(
            'Failed loading categories',
            err
          );
        }
      });
  }
}