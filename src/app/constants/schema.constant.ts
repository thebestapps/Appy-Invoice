export const createSchemaProducts: string = `
CREATE TABLE IF NOT EXISTS product (
  itemNo INTEGER PRIMARY KEY NOT NULL,
  serialNo TEXT,
  lblBarCodeSearch TEXT,
  aName TEXT,
  eName TEXT,
  unitNo_defaultSell INT,
  barcodeFormat INT,
  barCode TEXT,
  taxPurchaseAmount INT,
  taxPercent INT,
  taxPurchasePercent INT,
  discount INT,
  discount_Percentage INT,
  sellPrice1 INT,
  sellPrice2 INT,
  sellPrice3 INT,
  sellPrice4 INT,
  tax_isUseSeparateFieldsForTax BOOLEAN CHECK (tax_isUseSeparateFieldsForTax IN (0, 1))
  );
`;


export const createSchemaClientVendorBegining: string = `
CREATE TABLE IF NOT EXISTS clientVendorBeginingBalance (
  transactionNo INTEGER PRIMARY KEY NOT NULL,
  clientVendorNo INT,
  aName TEXT,
  eName TEXT,
  dateG TEXT,
  credit TEXT,
  debit TEXT,
  note TEXT,
  paperBillNum INT,
  invoiceVATID INT
  );
`;

export const CompanySchema = `CREATE TABLE IF NOT EXISTS company (
    businessRegistrationNo INTEGER PRIMARY KEY NOT NULL,
    companyNo INT,
    aName TEXT,
    eName TEXT,
    telephone1 INT,
    address TEXT,
    dateOfEstablishment TEXT,
    telephone2 INT,
    officialEName TEXT,
    officialAName TEXT,
    eLocation TEXT,
    aLocation TEXT,
    isIncludeBranchName BOOLEAN CHECK (isIncludeBranchName IN (0, 1)),
    isShowHeaderInfoInReports BOOLEAN CHECK (isShowHeaderInfoInReports IN (0, 1)),
    purpose TEXT,
    note TEXT,
    appartmentNum INT,
    street_Eng TEXT,
    street_Arb TEXT,
    district_Eng TEXT,
    district_Arabic TEXT,
    city_Eng TEXT,
    city_Arb TEXT,
    country_Eng TEXT,
    country_Arb TEXT,
    POBoxAdditionalNum INT,
    POBox INT,
    secondBusinessID TEXT,
    secondBusinessIDType TEXT,
    companyIconLocation TEXT,
    companyIconLocationA4 TEXT,
    isDifferentLogoForA4 BOOLEAN CHECK (isDifferentLogoForA4 IN (0, 1))
    );
`;

export const createSchemaClientVendor: string = `
CREATE TABLE IF NOT EXISTS clientVendor (
  clientVendorNo INTEGER PRIMARY KEY NOT NULL,
  typeOfClientOrVendor INT,
  userNumber INT,
  eName TEXT,
  aName TEXT,
  eDescription TEXT,
  aDescription TEXT,
  VATID INT,
  mainContract1 TEXT,
  mainContract2 TEXT,
  mainContract3 TEXT,
  mainContract4 TEXT,
  accountNo INT,
  IDCard INT,
  address TEXT,
  warnMaxBalance INT,
  warnMinBalance INT,
  maxBalanceAllowed INT,
  minBalanceAllowed INT,
  note TEXT,
  discountPercentage INT,
  appartmentNum INT,
  street_Eng TEXT,
  street_Arb TEXT,
  district_Eng TEXT,
  district_Arabic TEXT,
  city_Eng TEXT,
  city_Arb INT,
  country_Eng TEXT,
  country_Arb TEXT,
  POBoxAdditionalNum INT,
  POBox INT,
  secondBusinessID TEXT,
  secondBusinessIDType TEXT
  );
`;

export const InvoiceBuySchema = `CREATE TABLE IF NOT EXISTS InvoiceBuy(
  invoiceNo INTEGER PRIMARY KEY NOT NULL,
  buildingNo TEXT,
  userNumber INT,
  dateG TEXT,
  clientVendorNo TEXT,
  note TEXT
  );
`;

export const InvoiceBuyUnitSchema = `CREATE TABLE IF NOT EXISTS InvoiceBuyUnit(
  itemNo INTEGER PRIMARY KEY NOT NULL,
  invoiceNo INT,
    aName TEXT,
    eName TEXT,
    unitNo INT,
    quantity INT,
    price INT,
    discount INT,
    taxRate1_total INT,
    taxRate1_Percentage INT,
    totalPlusTax INT,
    total INT
  );
`;