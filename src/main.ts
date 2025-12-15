import { debug } from "./common/debug.js";
import { runDebug, runDebugTrinaryView } from "./debug/test.js";
import { TrinaryView, TRYTES_IN_BYTE } from "./trinary/binary-trinary-adapter.js";


const args = process.argv.slice(2);

if (args.includes("--debug")) {
    debug.IS_DEBUG_MODE = true;
}

const createMemory = (sizeInTrytes: number): TrinaryView => {
    return new TrinaryView(new DataView(new ArrayBuffer(sizeInTrytes * TRYTES_IN_BYTE)));
}

function getBitsFromBuffer(buffer: ArrayBuffer): number[] {
    let uint8View = new Uint8Array(buffer);
    let bits = [];

    for (let i = 0; i < uint8View.length; i++) {
        let byte = uint8View[i] as number;

        for (let j = 7; j >= 0; j--) {
            let bit = (byte >> j) & 1;
            bits.push(bit);
        }
    }
    return bits;
}

interface iCPU {
    memory: TrinaryView;

    registerNames?: string[];

    registers: TrinaryView;

    registerMap: Record<string, number>;

    getRegisterValue(registerName: string): number | null;

    setRegisterValue(registerName: string, value: number): void;
}

class CPU implements iCPU {
    public memory: TrinaryView;

    public registerNames: string[];

    public registers: TrinaryView;

    public registerMap: Record<string, number>;

    constructor(memory: TrinaryView) {
        this.memory = memory;

        this.registerNames = ["ip", "acc", "r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8"];

        this.registers = createMemory(this.registerNames.length * 2); //2 trytes per register

        this.registerMap = this.registerNames.reduce((map, value, index) => {
            map[value] = index;
            return map;
        }, {} as Record<string, number>);
    }

    public getRegisterValue(registerName: string): number | null {
        const registerIndex = this.registerMap[registerName];
        if (registerIndex === undefined) {
            debug.error(`Register ${registerName} does not exist.`);
            return null;
        }
        return this.registers.getInt12(registerIndex * 2);
    }

    public setRegisterValue(registerName: string, value: number): void {
        const registerIndex = this.registerMap[registerName];
        if (registerIndex === undefined) {
            debug.error(`Register ${registerName} does not exist.`);
            return;
        }
        return this.registers.setInt12(registerIndex * 2, value);
    }

}

const cpu = new CPU(createMemory(6));

debug.log("CPU Memory Size (in bytes): ", cpu.memory.sizeInBytes);
debug.log("Memory Bits", cpu.memory.dataview.buffer);
debug.log("Registers Bits", getBitsFromBuffer(cpu.registers.dataview.buffer));
debug.log("Memory Bits", getBitsFromBuffer(cpu.memory.dataview.buffer));
debug.log("CPU registers map: ", cpu.registerMap);
debug.log("CPU get register 'ip' value: ", cpu.getRegisterValue("ip"));
cpu.setRegisterValue("ip", 42);
debug.log("CPU set register 'ip' to 42.");
debug.log("CPU get register 'ip' value: ", cpu.getRegisterValue("ip"));

runDebugTrinaryView();

debug.log("registers Bits", getBitsFromBuffer(cpu.registers.dataview.buffer));

//runDebug();
