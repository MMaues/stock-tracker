export interface StockQuote {
    c: number;
    d: number;
    dp: number;
    h: number;
    l: number;
    o: number;
    pc: number;
    t: number;
}

export interface StocksTable {
    stock: Array<Stocks>
}

export interface Stocks {
    ticker: string;
    name: string;
    quantity: number;
    midprice: number;
    price: number;
    change: number;
    balance: number;
}