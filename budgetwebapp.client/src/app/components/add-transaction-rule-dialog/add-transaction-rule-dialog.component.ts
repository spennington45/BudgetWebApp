import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Category, TransactionRule, User } from '../../models';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-add-transaction-rule-dialog',
  standalone: false,
  templateUrl: './add-transaction-rule-dialog.component.html',
  styleUrl: './add-transaction-rule-dialog.component.css',
})
export class AddTransactionRuleDialogComponent implements OnInit {

  categories: Category[] = [];

  currentUser: User | null = null;

  loading = true;

  rule: TransactionRule = {
    transactionRuleId: 0,
    userId: 0,
    matchType: 'Contains',
    matchValue: '',
    categoryId: 0,
    isEnabled: true
  };

  constructor(
    private dialogRef:
      MatDialogRef<AddTransactionRuleDialogComponent>,
    private authService: AuthService,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {

    this.authService.currentUser$
      .subscribe(user => {

        if (!user) {
          return;
        }

        this.currentUser = user;
        this.rule.userId = user.userId;

        this.loadCategories(user.userId);
      });
  }

  private loadCategories(userId: number): void {

    this.loading = true;

    this.categoryService
      .getAllCategories()
      .subscribe({
        next: categories => {
          this.categories = categories;
          this.loading = false;
        },
        error: err => {
          console.error(
            'Failed loading categories',
            err
          )

          this.loading = false;
        }
      });

  }

  save(): void {
    if (!this.rule.matchValue.trim()) {
      return;
    }

    if (!this.rule.categoryId) {
      return;
    }
    this.dialogRef.close(this.rule);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}