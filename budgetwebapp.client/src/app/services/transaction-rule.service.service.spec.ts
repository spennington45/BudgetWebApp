import { TestBed } from '@angular/core/testing';

import { TransactionRuleServiceService } from './transaction-rule.service.service';

describe('TransactionRuleServiceService', () => {
  let service: TransactionRuleServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionRuleServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
