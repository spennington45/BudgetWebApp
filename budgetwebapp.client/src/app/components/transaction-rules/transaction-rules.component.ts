import { Component, OnInit } from '@angular/core';
import { TransactionRuleService } from '../../services/transaction-rule.service.service';
import { AuthService } from '../../services/auth.service';
import { TransactionRule } from '../../models';

@Component({
  selector: 'app-transaction-rules',
  templateUrl: './transaction-rules.component.html',
  styleUrls: ['./transaction-rules.component.css'],
})
export class TransactionRulesComponent implements OnInit {

  transactionRules: TransactionRule[] = [];
  filteredRules: TransactionRule[] = [];

  searchText = '';
  loading = false;

  constructor(
    private transactionRuleService: TransactionRuleService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.authService.currentUser$
      .subscribe(user => {
        if (!user) {
          return;
        }
        this.loadRules(user.userId);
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
    console.log('Open Add Rule Dialog');
  }

  editRule(rule: TransactionRule): void {
    console.log(
      'Open Edit Rule Dialog',
      rule
    );
  }
}