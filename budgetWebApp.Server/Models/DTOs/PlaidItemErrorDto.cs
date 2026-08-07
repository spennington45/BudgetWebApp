namespace budgetWebApp.Server.Models.DTOs
{
    public class PlaidItemErrorDto
    {
        public long PlaidItemId { get; set; }

        public string InstitutionName { get; set; } = string.Empty;

        public string ErrorCode { get; set; } = string.Empty;

        public string? ErrorMessage { get; set; }
    }
}
