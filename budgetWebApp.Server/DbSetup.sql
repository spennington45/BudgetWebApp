BEGIN TRANSACTION

DROP TABLE IF EXISTS PlaidItemError;
DROP TABLE IF EXISTS PlaidSyncCursor;
DROP TABLE IF EXISTS BudgetLineItem;
DROP TABLE IF EXISTS PlaidAccount;
DROP TABLE IF EXISTS PlaidItem;
DROP TABLE IF EXISTS RecurringExpense;
DROP TABLE IF EXISTS BudgetTotal;
DROP TABLE IF EXISTS Budget;
DROP TABLE IF EXISTS SourceType;
DROP TABLE IF EXISTS Category;
DROP TABLE IF EXISTS [User];
DROP TABLE IF EXISTS TransactionRule;

CREATE TABLE [User] (
    UserId BIGINT IDENTITY(1,1) PRIMARY KEY,
    ExternalId NVARCHAR(100) NOT NULL,      
    Name NVARCHAR(200) NULL,                
    Picture NVARCHAR(Max) NULL,
    Email NVARCHAR(250) NOT NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
);

ALTER TABLE [User]
ADD CONSTRAINT UQ_User_ExternalId UNIQUE (ExternalId);

ALTER TABLE [User]
ADD CONSTRAINT UQ_User_Email UNIQUE (Email);

CREATE TABLE Category (
    CategoryId BIGINT IDENTITY(1,1) PRIMARY KEY,
    CategoryName NVARCHAR(150)
);

CREATE TABLE SourceType (
    SourceTypeId BIGINT IDENTITY(1,1) PRIMARY KEY,
    SourceName NVARCHAR(250)
);

CREATE TABLE Budget (
    BudgetId BIGINT IDENTITY(1,1) PRIMARY KEY,
    Year INT NOT NULL,
    Month INT NOT NULL,
    UserId BIGINT NOT NULL,
    CONSTRAINT FK_Budget_User FOREIGN KEY (UserId)
        REFERENCES [User](UserId)
        ON DELETE NO ACTION,

    CONSTRAINT UQ_Budget_AccountId_UserId_Year_Month UNIQUE (UserId, Year, Month)
);

CREATE TABLE BudgetTotal (
    BudgetTotalId BIGINT IDENTITY(1,1) PRIMARY KEY,
    UserId BIGINT NOT NULL,
    TotalValue DECIMAL(18,2) NOT NULL DEFAULT 0,

    CONSTRAINT FK_BudgetTotal_User FOREIGN KEY (UserId)
        REFERENCES [User](UserId)
        ON DELETE NO ACTION
);

CREATE TABLE PlaidItem (
    PlaidItemId BIGINT IDENTITY(1,1) PRIMARY KEY,
    UserId BIGINT NOT NULL,
    ItemId NVARCHAR(200) NOT NULL,          -- Plaid item_id
    AccessToken NVARCHAR(500) NOT NULL,     -- Plaid access_token (store encrypted if possible)
    InstitutionName NVARCHAR(200) NULL,     -- e.g., "US Bank"
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_PlaidItem_User FOREIGN KEY (UserId)
        REFERENCES [User](UserId)
        ON DELETE CASCADE,
    CONSTRAINT UQ_PlaidItem_ItemId UNIQUE (ItemId)
);

CREATE TABLE PlaidAccount (
    PlaidAccountId BIGINT IDENTITY(1,1) PRIMARY KEY,
    PlaidItemId BIGINT NOT NULL,
    AccountId NVARCHAR(200) NOT NULL,       -- Plaid account_id
    Name NVARCHAR(200) NULL,                -- e.g., "Everyday Checking"
    Mask NVARCHAR(10) NULL,                 -- last 2–4 digits
    Type NVARCHAR(50) NULL,                 -- "depository", "credit", etc.
    Subtype NVARCHAR(50) NULL,              -- "checking", "savings", etc.
    OfficialName NVARCHAR(200) NULL,        -- optional
    CurrentBalance DECIMAL(18,2) NULL,
    AvailableBalance DECIMAL(18,2) NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_PlaidAccount_PlaidItem FOREIGN KEY (PlaidItemId)
        REFERENCES PlaidItem(PlaidItemId)
        ON DELETE CASCADE,
     CONSTRAINT UQ_PlaidAccount_AccountId_ItemId UNIQUE (AccountId, PlaidItemId)
);

CREATE TABLE BudgetLineItem (
    BudgetLineItemId BIGINT IDENTITY PRIMARY KEY,
    BudgetId BIGINT NOT NULL,
    TransactionId NVARCHAR(255),
    PendingTransactionId NVARCHAR(255),
    Date DATE NOT NULL,
    Value DECIMAL(18,2) NOT NULL,
    Name NVARCHAR(255),
    MerchantName NVARCHAR(255),
    Pending BIT NOT NULL,
    CategoryId BIGINT NOT NULL,
    PlaidAccountId BIGINT,
    UserId BIGINT NOT NULL,
    SourceTypeId BIGINT NOT NULL,
    IsTransfer BIT NOT NULL DEFAULT 0,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_BugetLineItem_Budget FOREIGN KEY (BudgetId)
        REFERENCES Budget(BudgetId)
        ON DELETE NO ACTION,
    CONSTRAINT FK_BugetLineItem_Category FOREIGN KEY (CategoryId)
        REFERENCES Category(CategoryId)
        ON DELETE NO ACTION,
    CONSTRAINT FK_BudgetLineItem_SourceType FOREIGN KEY (SourceTypeId)
        REFERENCES SourceType(SourceTypeId)
        ON DELETE NO ACTION,
    CONSTRAINT FK_BudgetLineItem_PlaidAccount FOREIGN KEY (PlaidAccountId)
        REFERENCES PlaidAccount(PlaidAccountId)
        ON DELETE NO ACTION,
);

CREATE TABLE RecurringExpense (
    RecurringExpenseId BIGINT IDENTITY(1,1) PRIMARY KEY,
    Label VARCHAR(250),
    CategoryId BIGINT NOT NULL,
    SourceTypeId BIGINT NOT NULL,
    [Value] DECIMAL(18,2) NOT NULL DEFAULT 0,
    UserId BIGINT NOT NULL,
    CONSTRAINT FK_RecurringExpenses_Category FOREIGN KEY (CategoryId)
        REFERENCES Category(CategoryId)
        ON DELETE NO ACTION,
    CONSTRAINT FK_RecurringExpenses_SourceType FOREIGN KEY (SourceTypeId)
        REFERENCES SourceType(SourceTypeId)
        ON DELETE NO ACTION,
    CONSTRAINT FK_RecurringExpenses_User FOREIGN KEY (UserId)
        REFERENCES [User](UserId)
        ON DELETE NO ACTION
);

CREATE TABLE PlaidSyncCursor (
    PlaidItemId BIGINT PRIMARY KEY,
    [Cursor] NVARCHAR(MAX),
    UpdatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_PlaidSyncCursor_PlaidItem FOREIGN KEY (PlaidItemId)
        REFERENCES PlaidItem(PlaidItemId)
        ON DELETE NO ACTION
);

CREATE TABLE PlaidItemError (
    PlaidItemErrorId BIGINT IDENTITY(1,1) PRIMARY KEY,

    PlaidItemId BIGINT NOT NULL,
    UserId BIGINT NOT NULL,

    ErrorCode NVARCHAR(100) NOT NULL,
    ErrorMessage NVARCHAR(1000) NULL,

    FirstOccurredAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    LastOccurredAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_PlaidItemError_PlaidItem
        FOREIGN KEY (PlaidItemId)
        REFERENCES PlaidItem(PlaidItemId)
        ON DELETE NO ACTION,

    CONSTRAINT FK_PlaidItemError_User
        FOREIGN KEY (UserId)
        REFERENCES [User](UserId)
        ON DELETE NO ACTION,

    CONSTRAINT UQ_PlaidItemError_PlaidItemId
        UNIQUE (PlaidItemId)
);

CREATE TABLE TransactionRule (
    TransactionRuleId BIGINT IDENTITY PRIMARY KEY,
    UserId BIGINT NOT NULL,
    MatchType NVARCHAR(50) NOT NULL,
    MatchValue NVARCHAR(200) NOT NULL,
    CategoryId BIGINT NOT NULL,
    IsEnabled BIT NOT NULL DEFAULT 1,
    CreatedDate DATETIME2 NOT NULL DEFAULT GETUTCDATE()

    CONSTRAINT FK_TransactionRule_User
      FOREIGN KEY (UserId)
      REFERENCES [User](UserId)
      ON DELETE NO ACTION,

    CONSTRAINT FK_TransactionRule_Category
      FOREIGN KEY (CategoryId)
      REFERENCES Category(CategoryId)
      ON DELETE NO ACTION,
);
COMMIT