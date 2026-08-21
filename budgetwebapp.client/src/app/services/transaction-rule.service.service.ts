import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment as env } from '../../environments/environment';
import { TransactionRule } from "../models";

@Injectable({
  providedIn: 'root'
})

export class TransactionRuleService {

  constructor(
    private http: HttpClient
  ) { }

  getTransactionRulesByUserId(userId: number) {
    return this.http.get<TransactionRule[]>(
      `${env.BASE_URL}/TransactionRule/GetTransactionRulesByUserId/${userId}`
    );
  }

  addTransactionRule(rule: TransactionRule) {
    return this.http.post<TransactionRule>(
      `${env.BASE_URL}/TransactionRule/AddTransactionRule`,
      rule
    );
  }

  updateTransactionRule(rule: TransactionRule) {
    return this.http.put<TransactionRule>(
      `${env.BASE_URL}/TransactionRule/UpdateTransactionRule`,
      rule
    );
  }

  deleteTransactionRule(id: number) {
    return this.http.delete(
      `${env.BASE_URL}/TransactionRule/DeleteTransactionRule/${id}`
    );
  }
}
