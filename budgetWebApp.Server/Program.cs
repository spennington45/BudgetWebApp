using budgetWebApp.Server.Helpers;
using budgetWebApp.Server.Interfaces;
using budgetWebApp.Server.Mapper;
using budgetWebApp.Server.Models;
using budgetWebApp.Server.Repositories;
using budgetWebApp.Server.Services;
using Going.Plaid;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using System.Text.Json.Serialization;


var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
});
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddDbContext<BudgetContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<IBudgetRepository, BudgetRepository>();
builder.Services.AddScoped<ISourceTypeRepository, SourceTypeRepository>();
builder.Services.AddScoped<ICategoryRepository, CategoryRepository>();
builder.Services.AddScoped<IBudgetLineItemRepository, BudgetLineItemRepository>();
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IBudgetTotalRepository, BudgetTotalRepository>();
builder.Services.AddScoped<IRecurringExpenseRepository, RecurringExpenseRepository>();
builder.Services.AddScoped<IPlaidRepository, PlaidRepository>();
builder.Services.AddScoped<ITransactionRuleRepository, TransactionRuleRepository>();
builder.Services.AddHttpClient<PlaidAuthService>();
builder.Services.AddScoped<PlaidService>();
builder.Services.AddSingleton(new PlaidClient(
    Going.Plaid.Environment.Sandbox,
    System.Environment.GetEnvironmentVariable("PLAID_CLIENT_ID"),
    System.Environment.GetEnvironmentVariable("PLAID_SANDBOX_SECRET")
));

builder.Services.AddAutoMapper(cfg =>
{
    cfg.AddProfile<BudgetMapper>();
    cfg.AddProfile<CategoryMapper>();
    cfg.AddProfile<SourceTypeMapper>();
    cfg.AddProfile<BudgetLineItemMapper>();
    cfg.AddProfile<BudgetTotalMapper>();
    cfg.AddProfile<UserMapper>();
    cfg.AddProfile<RecurringExpenseMapper>();
    cfg.AddProfile<PlaidMapper>();
    cfg.AddProfile<TransactionRuleMapper>();
});
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]))
    };
})
.AddGoogle(options =>
{
    options.ClientId = GoogleLoginConfig.GoogleClientId;
    options.ClientSecret = GoogleLoginConfig.GoogleClientSecret;
});

builder.Services.AddAuthorization();


var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();
app.UseCors(x => x
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader()
);
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();
