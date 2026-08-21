import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AuthService } from '../../services/auth.service';
import { LoginComponent } from '../login/login.component';
import { PlaidItemError, User } from '../../models';
import { PlaidService } from '../../services/plaid.service';
import { PlaidSyncErrorDialogComponent } from '../plaid-sync-error-dialog/plaid-sync-error-dialog.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class HeaderComponent implements OnInit {
  user: User | null = null;
  plaidErrors: PlaidItemError[] = [];
  constructor(
    private dialog: MatDialog,
    private authService: AuthService,
    private plaidService: PlaidService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Subscribe to reactive user updates
    this.authService.currentUser$.subscribe((user: User | null) => {
      this.user = user;
      this.loadPlaidErrors()
    });
  }

  login(): void {
    this.dialog.open(LoginComponent, {
      disableClose: false,
      autoFocus: true
    });
  }

  logout(): void {
    this.authService.logout();
  }

  loadPlaidErrors(): void {
    if (!this.user) {
      return;
    }

    this.plaidService
      .getPlaidErrors(this.user.userId)
      .subscribe(errors => {
        this.plaidErrors = errors;
      });
  }

  openPlaidErrors(): void {
    if (this.plaidErrors.length === 0) {
      return;
    }

    this.dialog.open(
      PlaidSyncErrorDialogComponent,
      {
        data: this.plaidErrors,
        width: '650px'
      });
  }

  goToTransactionRules(): void {
    this.router.navigate([
      '/transaction-rules'
    ]);
  }
}