using System;
using System.Collections.Generic;

namespace budgetWebApp.Server.Models;

public partial class User
{
    public long UserId { get; set; }

    public string ExternalId { get; set; } = null!;

    public string? Name { get; set; }

    public string? Picture { get; set; }

    public string Email { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    public virtual ICollection<BudgetTotal> BudgetTotals { get; set; } = new List<BudgetTotal>();

    public virtual ICollection<Budget> Budgets { get; set; } = new List<Budget>();

    public virtual ICollection<PlaidItemError> PlaidItemErrors { get; set; } = new List<PlaidItemError>();

    public virtual ICollection<PlaidItem> PlaidItems { get; set; } = new List<PlaidItem>();

    public virtual ICollection<RecurringExpense> RecurringExpenses { get; set; } = new List<RecurringExpense>();

    public virtual ICollection<TransactionRule> TransactionRules { get; set; } = new List<TransactionRule>();
}
