using System;
using System.Collections.Generic;

namespace budgetWebApp.Server.Models;

public partial class TransactionRule
{
    public long TransactionRuleId { get; set; }

    public long UserId { get; set; }

    public string MatchType { get; set; } = null!;

    public string MatchValue { get; set; } = null!;

    public long CategoryId { get; set; }

    public bool IsEnabled { get; set; }

    public DateTime CreatedDate { get; set; }

    public virtual Category Category { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}
