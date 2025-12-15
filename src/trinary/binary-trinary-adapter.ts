import { debug } from "../common/debug.js";
import { Oτ } from "./utils.js";

const TRYTE_SIZE_IN_BITS: number = 6;
const TRIT_SIZE_IN_BITS: number = 2;
const TRITS_IN_TRYTE: number = TRYTE_SIZE_IN_BITS / TRIT_SIZE_IN_BITS;
const BYTE_SIZE_IN_BITS: number = 8;
const BYTES_IN_TRYTE: number = TRYTE_SIZE_IN_BITS / BYTE_SIZE_IN_BITS;
const TRYTES_IN_BYTE: number = BYTE_SIZE_IN_BITS / TRYTE_SIZE_IN_BITS;

interface iTrinaryView {
    dataview: DataView<ArrayBuffer>;
    sizeInBits: number;
    sizeInTrits: number;
    sizeInBytes: number;
    sizeInTrytes: number;
}

class TrinaryView implements iTrinaryView {
    public dataview: DataView<ArrayBuffer>;
    public sizeInBits: number;
    public sizeInTrits: number;
    public sizeInBytes: number;
    public sizeInTrytes: number;

    constructor(dataview: DataView<ArrayBuffer>) {
        this.dataview = dataview;
        this.sizeInBits = dataview.byteLength * BYTE_SIZE_IN_BITS;
        this.sizeInTrits = this.sizeInBits / TRIT_SIZE_IN_BITS;
        this.sizeInBytes = dataview.byteLength;
        this.sizeInTrytes = this.sizeInBytes * TRYTES_IN_BYTE;
    }

    getTrit(index: number): number {
        debug.info("getTrit", "Index:", index);
        if (index < 0 || index >= this.sizeInTrits) {
            debug.info("Index out of bounds:", index, "Size in Trits:", this.sizeInTrits);
            throw new RangeError("Index out of bounds");
        }
        const byteIndex = Math.floor(index / (BYTE_SIZE_IN_BITS / TRIT_SIZE_IN_BITS));
        const bitOffset = (index % (BYTE_SIZE_IN_BITS / TRIT_SIZE_IN_BITS)) * TRIT_SIZE_IN_BITS;
        const byte = this.dataview.getUint8(byteIndex);
        debug.info("Byte Index:", byteIndex, "Bit Offset:", bitOffset, "byte Value:", byte);
        return (byte >> (BYTE_SIZE_IN_BITS - TRIT_SIZE_IN_BITS - bitOffset)) & 0b11;
    }

    setTrit(index: number, value: number): void {
        debug.info("setTrit", "Index:", index, "Value:", value);
        if (index < 0 || index >= this.sizeInTrits) {
            debug.info("Index out of bounds:", index, "Size in Trits:", this.sizeInTrits);
            throw new RangeError("Index out of bounds");
        }
        if (value < -1 || value > 1) {
            debug.info("Value out of range for trit (α, 0, Ω):", value);
            throw new RangeError("Value out of range for trit (α, 0, Ω)");
        }

        switch (value) {
            case -1:
                value = 0b10; // α
                break;
            case 0:
                value = 0b00; // 0
                break;
            case 1:
                value = 0b01; // Ω
                break;
        }

        const byteIndex = Math.floor(index / (BYTE_SIZE_IN_BITS / TRIT_SIZE_IN_BITS));
        const bitOffset = (index % (BYTE_SIZE_IN_BITS / TRIT_SIZE_IN_BITS)) * TRIT_SIZE_IN_BITS;
        let byte = this.dataview.getUint8(byteIndex);
        const mask = 0b11 << (BYTE_SIZE_IN_BITS - TRIT_SIZE_IN_BITS - bitOffset);
        byte = (byte & ~mask) | ((value << (BYTE_SIZE_IN_BITS - TRIT_SIZE_IN_BITS - bitOffset)) & mask);
        this.dataview.setUint8(byteIndex, byte);
    }

    getInt6(index: number): number {
        debug.info("getInt6", "Index:", index);
        if (index < 0 || index >= this.sizeInTrytes) {
            debug.info("Index out of bounds:", index, "Size in Trytes:", this.sizeInTrytes);
            throw new RangeError("Index out of bounds");
        }
        return 0;
    }

    setInt6(index: number, value: number): void {
        debug.info("setInt6", "Index:", index, "Value:", value);
        if (index < 0 || index >= this.sizeInTrytes) {
            debug.info("Index out of bounds:", index, "Size in Trytes:", this.sizeInTrytes);
            throw new RangeError("Index out of bounds");
        }
        if (value < Oτ("A") || value > Oτ("Z")) {
            debug.info("Value out of range for 6-trit integer:", value);
            throw new RangeError("Value out of range for 6-trit integer");
        }

    }

    getInt12(index: number): number {
        debug.info("getInt12", "Index:", index);
        if (index < 0 || index >= this.sizeInTrytes) {
            debug.info("Index out of bounds:", index, "Size in Trytes:", this.sizeInTrytes);
            throw new RangeError("Index out of bounds");
        }
        return 0;
    }

    setInt12(index: number, value: number): void {
        debug.info("setInt12", "Index:", index, "Value:", value);
        if (index < 0 || index >= this.sizeInTrytes) {
            debug.info("Index out of bounds:", index, "Size in Trytes:", this.sizeInTrytes);
            throw new RangeError("Index out of bounds");
        }
        if (value < Oτ("AA") || value > Oτ("ZZ")) {
            debug.info("Value out of range for 12-trit integer:", value);
            throw new RangeError("Value out of range for 12-trit integer");
        }

    }
}

export type { iTrinaryView };

export { TrinaryView, TRYTE_SIZE_IN_BITS, TRIT_SIZE_IN_BITS, TRITS_IN_TRYTE, BYTE_SIZE_IN_BITS, BYTES_IN_TRYTE, TRYTES_IN_BYTE };

function OT(arg0: string) {
    throw new Error("Function not implemented.");
}
