using AutoMapper;
using budgetWebApp.Server.Models.DTOs;

namespace budgetWebApp.Server.Mapper
{
    public class TransactionRuleMapper : Profile
    {
        public TransactionRuleMapper()
        {
            CreateMap<TransactionRuleMapper, TransactionRuleMapperDti>().ReverseMap();
        }
    }
}
