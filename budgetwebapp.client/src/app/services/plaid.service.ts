import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { environment as env } from '../../environments/environment';
import { PlaidAccount, PlaidItemError } from '../models';

declare var Plaid: any;

@Injectable({
  providedIn: 'root'
})

export class PlaidService {
  constructor(private http: HttpClient) { }

  createLinkToken(userId: string) {
    return this.http.post<{ link_token: string }>(
      `${env.BASE_URL}/Plaid/create-link-token`,
      JSON.stringify(userId),
      { headers: { 'Content-Type': 'application/json' } }
    );
  }

  exchangePublicToken(publicToken: string) {
    return this.http.post(
      `${env.BASE_URL}/Plaid/exchange`,
      JSON.stringify(publicToken),
      { headers: { 'Content-Type': 'application/json' } }
    );
  }

  openPlaidLink(
    token: string,
    onSuccess: (publicToken: string, metadata: any) => void
  ): void {
    const handler = Plaid.create({
      token: token,
      onSuccess: (public_token: string, metadata: any) => {
        console.log('Plaid Link success:', metadata);
        onSuccess(public_token, metadata);
      },
      onExit: (err: any, metadata: any) => {
        console.error('Plaid Link exited:', err, metadata);
      }
    });

    handler.open();
  }

  addPlaidDataLink(payload: any): Observable<any> {
    return this.http.post(
      `${env.BASE_URL}/Plaid/link`, payload);
  }

  syncPlaidItemsByUserId(payload: { userId: number }) {
    return this.http.post(`${env.BASE_URL}/Plaid/syncPladItemsByUserId`, payload);
  }

  getAccountsByUserId(id: number) {
    return this.http.get<PlaidAccount[]>(`${env.BASE_URL}/Plaid/getPlaidAccounts/${id}`);
  }

  getPlaidErrors(userId: number) {
    return this.http.get<PlaidItemError[]>(`${env.BASE_URL}/Plaid/errors/${userId}`);
  }

  getUpdateLinkToken(plaidItemId: number) {
    return this.http.get<{ linkToken: string }>(`${env.BASE_URL}/Plaid/updateLinkToken/${plaidItemId}`);
  }

  clearItemError(plaidItemId: number) {
    return this.http.delete(`${env.BASE_URL}/Plaid/itemError/${plaidItemId}`);
  }

  private plaidReconnectCompleted =
    new Subject<void>();

  plaidReconnectCompleted$ =
    this.plaidReconnectCompleted.asObservable();

  notifyPlaidReconnectCompleted(): void {
    this.plaidReconnectCompleted.next();
  }
}