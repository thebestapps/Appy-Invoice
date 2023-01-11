export class InvoiceSellB {
    invoiceNo?: number;
    clientVendorNo?: ClientVendor;
    aName?: string;//ClientVendor.aName;	
    eName?: string;	//ClientVendor.eName		
    dateG?: Date;
    storeNo?: Building;// 	Store	Lookup Table: Building  (Relation Key InvoiceSellB.storeNo= Building.buildingNo)	for help list (Building.buildingNo,eName,aName)
    isDeleted?: boolean;	//true when record is deleted	
    note?: string;// 	Notes		
    subTotal?: number;//	Total		
    subTotalDiscount?: number; 	//Total Discount		
    subNetTotal?: number; 	//Total-Discount		
    subNetTotalPlusTax?: number; 	//Net Total		
    subCount?: number; // 	Items Count		
    subQuantity?: number; // 	Quantity Sum		
    amountPayed01?: number;// 	Payment Cash		
    amountPayed02?: number;//	Payment Network		
    amountPayed03?: number;//	Payment Visa		
    amountLeft?: number;//	Rest Value		
    amountCalculatedPayed?: number;// 	(Cash+Network+Visa)		
    taxRate1_Percentage?: number;// 	0		
    taxRate1_Total?: number;// 	Total VAT		
    invoiceVATID?: number;// 	clientVendor.VatID		
    VATTypeNo?: number;//	1		
    VATGroupNo?: number;//	1		
    userNumber?: number;//	1	value 1 till finishing login process, then userID will be saved 	


}
export class InvoiceSellBUnit{
    invoiceNo?: number;
    buildingNo?:number;
    eName?: string; //item
    aName?: string;  //item
    itemNo?:number;  //item
    unitNo?: string;
    quantity?: number;
    price?:number;
    items?:Item;
    discount?:number;//Discount Value
    discountPercent?:number;//Discount %
    discountTotal?:number;//Discount Value
    total?:number;//Qty * Price
    totalPlusTax?:number;//(Qty*Price)+VAT amount
    barCode?: number;
    taxRate1_Percentage?:number; //VAT %
    taxRate1_Total?:number;  //VAT amount
    storeNo ?:number;   //Store
    itemCategoryNo?: string;//Item.itemCategoryNo
    itemClassificationTreeNo?: string;//Item.itemClassificationTreeNo
    itemDepartmentNo?: string;//Item.itemDepartmentNo
    itemModel?: string;//Item.itemModel

    
}
export class ClientVendor {
    eName?: string;
    aName?: string;
    clientVendorNo?: number;
}
export class Building {
    eName?: string;
    aName?: string;
    buildingNo?: number;
}
export class Item{
    eName?: string;
    aName?: string;
    barCode?: number;
    sellPrice?:number;
    itemNo?:number;
    itemCategoryNo?: string;
    itemClassificationTreeNo?: string;
    itemDepartmentNo?: string;
    itemModel?: string;
    unitNo_defaultSell?: string
}