export interface IStorage {
    retriveRecord<T>(key: string): T
    storeRecord<T>(key: string, record: T): void
    hasRecord(key: string): boolean
}
