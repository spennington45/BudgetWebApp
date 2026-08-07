using System;
using System.Collections.Generic;

namespace budgetWebApp.Server.Models;

public partial class PlaidAccountError
{
    public long PlaidAccountErrorId { get; set; }

    public long PlaidAccountId { get; set; }

    public long UserId { get; set; }

    public string ErrorCode { get; set; } = null!;

    public string? ErrorMessage { get; set; }

    public DateTime FirstOccurredAt { get; set; }

    public DateTime LastOccurredAt { get; set; }

    public virtual PlaidAccount PlaidAccount { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}
