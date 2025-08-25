export interface StockApi {
  symbol: string,
  name: string,
  price: number,
  change: number
}

export interface Stock extends StockApi{
  cost: number
}


