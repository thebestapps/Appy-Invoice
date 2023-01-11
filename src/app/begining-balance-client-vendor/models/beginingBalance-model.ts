export interface BeginingBalance {
    transactionNo: number;
    clientVendorNo: number;
    aName: string;
    eName: string;
    dateG: string | Date;
    credit: number;
    debit: number;
    note: string;
    paperBillNum: number;
    invoiceVATID: number;
}