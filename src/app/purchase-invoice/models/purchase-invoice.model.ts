export interface PurchaseInvoice {
    userNumber: string;
    invoiceNo: number;
    buildingNo: string;
    dateG: string;
    clientVendorNo: string;
    note: string;
}
export interface InvoiceList {
    invoiceNo: number;
    itemNo: number;//item number
    aName: string;
    eName: string;
    unitNo: number;//unit
    quantity: number;//quantity
    price: number;//price
    discount: number;//discount
    taxRate1_total: number;//vat amount
    taxRate1_Percentage: number;//vat%
    totalPlusTax: number;//(Qty*Price)+VAT amount
    total: number;
}