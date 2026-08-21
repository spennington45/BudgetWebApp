namespace budgetWebApp.Server.Models.DTOs
{
    public class TransactionRuleDto
    {
        public long TransactionRuleId { get; set; }

        public long UserId { get; set; }

        public string MatchType { get; set; } = null!;

        public string MatchValue { get; set; } = null!;

        public long CategoryId { get; set; }

        public bool IsEnabled { get; set; }
    }
}
