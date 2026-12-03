// Type definitions for cardano-api
// Each method resolves with the parsed JSON body returned by the Cardano
// Explorer API, which is either { Right: <result> } or { Left: <error message> }.

declare namespace cardano {
  type ExplorerResponse<T = any> = { Right: T } | { Left: string }

  interface AddressQuery {
    address: string
  }

  interface BlockQuery {
    hash: string
  }

  interface BlocksPagesQuery {
    page?: number
    pageSize?: number
  }

  interface BlockTransactionQuery {
    hash: string
    limit?: number
    offset?: number
  }

  interface BlocksTotalQuery {
    pageSize?: number
  }

  interface EpochQuery {
    epoch: number
    slot?: number
  }

  interface GenesisAddressQuery {
    page?: number
    pageSize?: number
    redeemed?: boolean
  }

  interface GenesisPagesTotalQuery {
    pageSize?: number
    redeemed?: boolean
  }

  interface TransactionQuery {
    txid: string
  }

  interface Cardano {
    address<T = any>(query: AddressQuery): Promise<ExplorerResponse<T>>
    block<T = any>(query: BlockQuery): Promise<ExplorerResponse<T>>
    blocksPages<T = any>(query?: BlocksPagesQuery): Promise<ExplorerResponse<T>>
    blockTransaction<T = any>(query: BlockTransactionQuery): Promise<ExplorerResponse<T>>
    blocksTotal<T = any>(query?: BlocksTotalQuery): Promise<ExplorerResponse<T>>
    epoch<T = any>(query: EpochQuery): Promise<ExplorerResponse<T>>
    genesisAddress<T = any>(query?: GenesisAddressQuery): Promise<ExplorerResponse<T>>
    genesisPagesTotal<T = any>(query?: GenesisPagesTotalQuery): Promise<ExplorerResponse<T>>
    genesisSummary<T = any>(): Promise<ExplorerResponse<T>>
    transaction<T = any>(query: TransactionQuery): Promise<ExplorerResponse<T>>
    transactionLast<T = any>(): Promise<ExplorerResponse<T>>
  }
}

declare const cardano: cardano.Cardano

export = cardano
