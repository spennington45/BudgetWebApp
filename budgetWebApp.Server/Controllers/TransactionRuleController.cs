using AutoMapper;
using budgetWebApp.Server.Interfaces;
using budgetWebApp.Server.Models;
using budgetWebApp.Server.Models.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace budgetWebApp.Server.Controllers
{
    [Authorize]
    [ApiController]
    [Route("[controller]")]
    public class TransactionRuleController : AuthenticatedController
    {
        private readonly ILogger<TransactionRuleController> _logger;
        private readonly ITransactionRuleRepository _transactionRuleRepository;
        private readonly IUserRepository _userRepository;
        private readonly IMapper _mapper;

        public TransactionRuleController(
            ILogger<TransactionRuleController> logger,
            ITransactionRuleRepository transactionRuleRepository,
            IUserRepository userRepository,
            IMapper mapper)
        {
            _logger = logger ?? throw new ArgumentNullException(nameof(logger));
            _transactionRuleRepository = transactionRuleRepository ??
                throw new ArgumentNullException(nameof(transactionRuleRepository));
            _userRepository = userRepository;
            _mapper = mapper;
        }

        [HttpGet("GetTransactionRulesByUserId/{id}")]
        [ProducesResponseType(typeof(IEnumerable<TransactionRule>), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<IEnumerable<TransactionRule>>> GetTransactionRulesByUserId(long id)
        {
            _logger.LogInformation($"Requesting transaction rules for user ID {id}");

            var rules = await _transactionRuleRepository.GetTransactionRulesByUserIdAsync(id);

            if (rules == null || !rules.Any())
            {
                _logger.LogWarning($"No transaction rules found for user ID {id}");
                return NotFound();
            }

            var ownershipResult = ValidateOwnership(id);
            if (ownershipResult != null)
                return ownershipResult;

            return Ok(rules);
        }

        [HttpGet("GetTransactionRuleById/{id}")]
        [ProducesResponseType(typeof(TransactionRule), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<TransactionRule>> GetTransactionRuleById(long id)
        {
            _logger.LogInformation($"Requesting transaction rule ID {id}");

            var rule = await _transactionRuleRepository.GetTransactionRulesByTransactionRuleIdAsync(id);

            if (rule == null || rule.TransactionRuleId <= 0)
            {
                _logger.LogWarning($"No transaction rule found for ID {id}");
                return NotFound();
            }

            var ownershipResult = ValidateOwnership(rule.UserId);
            if (ownershipResult != null)
                return ownershipResult;

            return Ok(rule);
        }

        [HttpPost("AddTransactionRule")]
        [ProducesResponseType(typeof(TransactionRule), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<TransactionRule>> AddTransactionRule(
            [FromBody] TransactionRuleDto transactionRuleDto)
        {
            if (transactionRuleDto == null || transactionRuleDto.UserId <= 0)
            {
                _logger.LogWarning("Invalid transaction rule creation request.");
                return BadRequest("Invalid transaction rule data.");
            }

            var ownershipResult = ValidateOwnership(transactionRuleDto.UserId);
            if (ownershipResult != null)
                return ownershipResult;

            var rule = _mapper.Map<TransactionRule>(transactionRuleDto);

            var createdRule =
                await _transactionRuleRepository.AddTransactionRuleAsync(rule);

            if (createdRule == null)
            {
                _logger.LogError("Failed to create transaction rule.");
                return BadRequest("Could not create transaction rule.");
            }

            _logger.LogInformation(
                $"Transaction rule created successfully with ID {createdRule.TransactionRuleId}");

            return Ok(createdRule);
        }

        [HttpPut("UpdateTransactionRule")]
        [ProducesResponseType(typeof(TransactionRule), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<TransactionRule>> UpdateTransactionRule(
            [FromBody] TransactionRuleDto transactionRuleDto)
        {
            if (transactionRuleDto == null || transactionRuleDto.TransactionRuleId <= 0)
            {
                _logger.LogWarning("Invalid transaction rule update request.");
                return BadRequest("Invalid transaction rule data.");
            }

            var existingRule =
                await _transactionRuleRepository.GetTransactionRulesByTransactionRuleIdAsync(
                    transactionRuleDto.TransactionRuleId);

            if (existingRule == null)
            {
                return NotFound();
            }

            var ownershipResult = ValidateOwnership(existingRule.UserId);
            if (ownershipResult != null)
                return ownershipResult;

            existingRule.MatchType = transactionRuleDto.MatchType;
            existingRule.MatchValue = transactionRuleDto.MatchValue;
            existingRule.CategoryId = transactionRuleDto.CategoryId;
            existingRule.IsEnabled = transactionRuleDto.IsEnabled;

            var updatedRule =
                await _transactionRuleRepository.UpdateTransactionRuleAsync(existingRule);

            if (updatedRule == null)
            {
                _logger.LogWarning(
                    $"Transaction rule with ID {transactionRuleDto.TransactionRuleId} not found.");

                return NotFound();
            }

            _logger.LogInformation(
                $"Transaction rule {transactionRuleDto.TransactionRuleId} updated successfully.");

            return Ok(updatedRule);
        }

        [HttpDelete("DeleteTransactionRule/{id}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> DeleteTransactionRule(long id)
        {
            var existingRule =
                await _transactionRuleRepository.GetTransactionRulesByTransactionRuleIdAsync(id);

            if (existingRule == null)
            {
                return NotFound();
            }

            var ownershipResult = ValidateOwnership(existingRule.UserId);
            if (ownershipResult != null)
                return ownershipResult;

            var success =
                await _transactionRuleRepository.DeleteTransactionRuleAsync(id);

            if (!success)
            {
                _logger.LogWarning(
                    $"Transaction rule with ID {id} not found or could not be deleted.");

                return NotFound();
            }

            _logger.LogInformation(
                $"Transaction rule with ID {id} deleted successfully.");

            return Ok();
        }
    }
}