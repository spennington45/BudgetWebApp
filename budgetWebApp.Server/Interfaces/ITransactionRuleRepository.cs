using budgetWebApp.Server.Models;

namespace budgetWebApp.Server.Interfaces
{
    public interface ITransactionRuleRepository
    {
        long? FindMatchingRule(string merchantName, long userId);

        Task<IEnumerable<TransactionRule>> GetTransactionRulesByUserIdAsync(long id);

        Task<TransactionRule> AddTransactionRuleAsync(TransactionRule transactionRule);

        Task<TransactionRule> UpdateTransactionRuleAsync(TransactionRule transactionRule);

        Task<bool> DeleteTransactionRuleAsync(long id);

        Task<TransactionRule> GetTransactionRulesByTransactionRuleIdAsync(long id);
    }
}
