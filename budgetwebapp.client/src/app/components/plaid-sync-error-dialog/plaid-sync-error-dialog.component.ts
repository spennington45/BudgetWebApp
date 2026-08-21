import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PlaidItemError } from '../../models';
import { PlaidService } from '../../services/plaid.service';
declare const Plaid: any;

@Component({
  selector: 'app-plaid-sync-error-dialog',
  standalone: false,
  templateUrl: './plaid-sync-error-dialog.component.html',
  styleUrl: './plaid-sync-error-dialog.component.css',
})

export class PlaidSyncErrorDialogComponent {

  constructor(
    private dialogRef: MatDialogRef<PlaidSyncErrorDialogComponent>,
    private plaidService: PlaidService,
    @Inject(MAT_DIALOG_DATA)
    public data: any
  ) { }

  ngOnDestroy(): void {
    console.log('PlaidSyncErrorDialog destroyed');
  }

  acknowledge(): void {
    console.log('Closing via acknowledge');
    this.dialogRef.close();
  }

  reconnect(error: PlaidItemError): void {

    this.plaidService
      .getUpdateLinkToken(error.plaidItemId)
      .subscribe(response => {

        const handler = Plaid.create({

          token: response.linkToken,

          onLoad: () => {
            console.log('Plaid loaded');
            this.dialogRef.close(true);
          },

          onSuccess: () => {

            console.log('SUCCESS');
            this.plaidService
              .clearItemError(error.plaidItemId)
              .subscribe({
                next: () => {
                  console.log('Clearing succeeded');
                  this.dialogRef.close(true);
                  this.plaidService.notifyPlaidReconnectCompleted();
                },
                error: err => {
                  console.error(
                    'Failed to clear Plaid item error:',
                    err
                  );
                }
              });

            error.reconnected = true;
          },

          onExit: (err: unknown, metadata: unknown) => {

            console.log('EXIT');
            console.log(err);
            console.log(metadata);

          }

        });

        console.log('Handler created');
        handler.open();
        console.log('Handler opened');
      });
  }

  canReconnect(error: PlaidItemError): boolean {

    const reconnectableErrors = [
      'ITEM_LOGIN_REQUIRED',
      'CONSENT_EXPIRED'
    ];

    return reconnectableErrors.includes(
      error.errorCode
    );

  }
}