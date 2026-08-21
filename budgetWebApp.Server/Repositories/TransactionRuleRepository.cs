using budgetWebApp.Server.Interfaces;
using budgetWebApp.Server.Models;
using Microsoft.EntityFrameworkCore;

namespace budgetWebApp.Server.Repositories
{
    public class TransactionRuleRepository : ITransactionRuleRepository
    {
        private readonly BudgetContext _context;

        public TransactionRuleRepository(BudgetContext context)
        {
            _context = context;
        }

        public async Task<TransactionRule> AddTransactionRuleAsync(TransactionRule transactionRule)
        {
            var newTransactionRule = await _context.TransactionRules.AddAsync(transactionRule);
            await _context.SaveChangesAsync();
            return newTransactionRule.Entity;
        }

        public async Task<bool> DeleteTransactionRuleAsync(long id)
        {
            var transactionRule = GetTransactionRulesByTransactionRuleIdAsync(id);
            if (transactionRule != null)
            {
                _context.Remove(transactionRule);
                await _context.SaveChangesAsync();
                return true;
            }

            return false;
        }

        public long? FindMatchingRule(string merchantName, long userId)
        {
            var rules = _context.TransactionRules.Where(x =>
                x.UserId == userId &&
                x.IsEnabled)
                .FirstOrDefault(x =>
                merchantName.Contains(
                    x.MatchValue,
                    StringComparison.OrdinalIgnoreCase));

            return rules?.CategoryId;
        }

        public async Task<TransactionRule> GetTransactionRulesByTransactionRuleIdAsync(long id)
        {
            return await _context.TransactionRules.FirstOrDefaultAsync(x => x.TransactionRuleId == id);
        }

        public async Task<IEnumerable<TransactionRule>> GetTransactionRulesByUserIdAsync(long id)
        {
            return await _context.TransactionRules
                .Where(x => x.UserId == id)
                .ToListAsync();
        }

        public async Task<TransactionRule> UpdateTransactionRuleAsync(TransactionRule transactionRule)
        {
            var newTransactionRule = _context.TransactionRules.Update(transactionRule);
            await _context.SaveChangesAsync();
            return newTransactionRule.Entity;
        }
    }
}
