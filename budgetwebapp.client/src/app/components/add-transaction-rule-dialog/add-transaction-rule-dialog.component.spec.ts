import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTransactionRuleDialogComponent } from './add-transaction-rule-dialog.component';

describe('AddTransactionRuleDialogComponent', () => {
  let component: AddTransactionRuleDialogComponent;
  let fixture: ComponentFixture<AddTransactionRuleDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddTransactionRuleDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTransactionRuleDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
