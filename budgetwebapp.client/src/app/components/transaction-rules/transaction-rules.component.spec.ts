import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionRulesComponent } from './transaction-rules.component';

describe('TransactionRulesComponent', () => {
  let component: TransactionRulesComponent;
  let fixture: ComponentFixture<TransactionRulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TransactionRulesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransactionRulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
