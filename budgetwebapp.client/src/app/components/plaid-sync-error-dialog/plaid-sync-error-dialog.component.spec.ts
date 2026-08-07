import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaidSyncErrorDialogComponent } from './plaid-sync-error-dialog.component';

describe('PlaidSyncErrorDialogComponent', () => {
  let component: PlaidSyncErrorDialogComponent;
  let fixture: ComponentFixture<PlaidSyncErrorDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlaidSyncErrorDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaidSyncErrorDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
