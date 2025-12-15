declare const TRYTE_SIZE_IN_BITS: number;
declare const TRIT_SIZE_IN_BITS: number;
declare const TRITS_IN_TRYTE: number;
declare const BYTE_SIZE_IN_BITS: number;
declare const BYTES_IN_TRYTE: number;
declare const TRYTES_IN_BYTE: number;
interface iTrinaryView {
    dataview: DataView<ArrayBuffer>;
    sizeInBits: number;
    sizeInTrits: number;
    sizeInBytes: number;
    sizeInTrytes: number;
}
declare class TrinaryView implements iTrinaryView {
    dataview: DataView<ArrayBuffer>;
    sizeInBits: number;
    sizeInTrits: number;
    sizeInBytes: number;
    sizeInTrytes: number;
    constructor(dataview: DataView<ArrayBuffer>);
    getTrit(index: number): number;
    setTrit(index: number, value: number): void;
    getInt6(index: number): number;
    setInt6(index: number, value: number): void;
    getInt12(index: number): number;
    setInt12(index: number, value: number): void;
}
export type { iTrinaryView };
export { TrinaryView, TRYTE_SIZE_IN_BITS, TRIT_SIZE_IN_BITS, TRITS_IN_TRYTE, BYTE_SIZE_IN_BITS, BYTES_IN_TRYTE, TRYTES_IN_BYTE };
//# sourceMappingURL=binary-trinary-adapter.d.ts.map