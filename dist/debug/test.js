import { debug } from "../common/debug.js";
import { TrinaryView } from "../trinary/binary-trinary-adapter.js";
import { TernanryBalancedLogicGates } from "../trinary/logic-gates.js";
import { Oτ } from "../trinary/utils.js";
function runDebug() {
    Oτ("AB0C0D");
    Oτ("000000A");
    Oτ("000000");
    Oτ("000Z");
    //
    Oτ("A");
    Oτ("B");
    Oτ("C");
    Oτ("D");
    Oτ("E");
    Oτ("F");
    Oτ("G");
    Oτ("H");
    Oτ("I");
    Oτ("J");
    Oτ("K");
    Oτ("L");
    Oτ("M");
    Oτ("N");
    Oτ("0");
    Oτ("O");
    Oτ("P");
    Oτ("Q");
    Oτ("R");
    Oτ("S");
    Oτ("T");
    Oτ("U");
    Oτ("V");
    Oτ("W");
    Oτ("X");
    Oτ("Y");
    Oτ("Z");
    //
    const TLG = new TernanryBalancedLogicGates();
    debug.log("A, B: AND, OR, NOT, XOR, NAND, NOR, IMP, IFF");
    debug.log("T, T: ", TLG.AND("T", "T"), ",", TLG.OR("T", "T"), ", ", TLG.NOT("T"), ", ", TLG.XOR("T", "T"), ",  ", TLG.NAND("T", "T"), ", ", TLG.NOR("T", "T"), ", ", TLG.IMPLIES("T", "T"), ", ", TLG.IFF("T", "T"));
    debug.log("T, 0: ", TLG.AND("T", "0"), ",", TLG.OR("T", "0"), ", ", TLG.NOT("T"), ", ", TLG.XOR("T", "0"), ",  ", TLG.NAND("T", "0"), ", ", TLG.NOR("T", "0"), ", ", TLG.IMPLIES("T", "0"), ", ", TLG.IFF("T", "0"));
    debug.log("T, 1: ", TLG.AND("T", "1"), ",", TLG.OR("T", "1"), ", ", TLG.NOT("T"), ", ", TLG.XOR("T", "1"), ",  ", TLG.NAND("T", "1"), ", ", TLG.NOR("T", "1"), ", ", TLG.IMPLIES("T", "1"), ", ", TLG.IFF("T", "1"));
    debug.log("0, T: ", TLG.AND("0", "T"), ",", TLG.OR("0", "T"), ", ", TLG.NOT("0"), ", ", TLG.XOR("0", "T"), ",  ", TLG.NAND("0", "T"), ", ", TLG.NOR("0", "T"), ", ", TLG.IMPLIES("0", "T"), ", ", TLG.IFF("0", "T"));
    debug.log("0, 0: ", TLG.AND("0", "0"), ",", TLG.OR("0", "0"), ", ", TLG.NOT("0"), ", ", TLG.XOR("0", "0"), ",  ", TLG.NAND("0", "0"), ", ", TLG.NOR("0", "0"), ", ", TLG.IMPLIES("0", "0"), ", ", TLG.IFF("0", "0"));
    debug.log("0, 1: ", TLG.AND("0", "1"), ",", TLG.OR("0", "1"), ", ", TLG.NOT("0"), ", ", TLG.XOR("0", "1"), ",  ", TLG.NAND("0", "1"), ", ", TLG.NOR("0", "1"), ", ", TLG.IMPLIES("0", "1"), ", ", TLG.IFF("0", "1"));
    debug.log("1, T: ", TLG.AND("1", "T"), ",", TLG.OR("1", "T"), ", ", TLG.NOT("1"), ", ", TLG.XOR("1", "T"), ",  ", TLG.NAND("1", "T"), ", ", TLG.NOR("1", "T"), ", ", TLG.IMPLIES("1", "T"), ", ", TLG.IFF("1", "T"));
    debug.log("1, 0: ", TLG.AND("1", "0"), ",", TLG.OR("1", "0"), ", ", TLG.NOT("1"), ", ", TLG.XOR("1", "0"), ",  ", TLG.NAND("1", "0"), ", ", TLG.NOR("1", "0"), ", ", TLG.IMPLIES("1", "0"), ", ", TLG.IFF("1", "0"));
    debug.log("1, 1: ", TLG.AND("1", "1"), ",", TLG.OR("1", "1"), ", ", TLG.NOT("1"), ", ", TLG.XOR("1", "1"), ",  ", TLG.NAND("1", "1"), ", ", TLG.NOR("1", "1"), ", ", TLG.IMPLIES("1", "1"), ", ", TLG.IFF("1", "1"));
    debug.log("\n\n\n");
    debug.log("Adder Test:");
    debug.log("A ,  B : OUT, CARRY");
    let tokens = ["T", "0", "1"];
    for (let i = 0; i < tokens.length; i++) {
        for (let j = 0; j < tokens.length; j++) {
            let a = tokens[i];
            let b = tokens[j];
            let out;
            let carry;
            let test;
            // Half Adder
            out = TLG.OR(TLG.AND(a, b), TLG.NAND(TLG.AND(a, b), TLG.XOR(a, b)));
            // Carry
            carry = TLG.OR(TLG.AND(TLG.AND(a, b), TLG.NOR(a, b)), TLG.AND(TLG.EQ(a, "1"), TLG.EQ(b, "1")));
            test = "";
            if (test)
                test = " ,    " + test;
            debug.log(a, ", ", b, ": ", out, ", ", carry, test);
        }
    }
}
function runDebugTrinaryView() {
    // Test TrinaryView
    const tv = new TrinaryView(new DataView(new ArrayBuffer(10))); // 10 trytes = 5 bytes
    tv.setInt12(Oτ("0N"), Oτ("OP"));
    tv.setInt12(Oτ("0O"), Oτ("0A"));
    tv.setInt12(Oτ("0P"), Oτ("LL"));
    tv.setInt12(Oτ("0Q"), Oτ("TT"));
    tv.setInt12(Oτ("0R"), Oτ("0A"));
    debug.log("TrinaryView Test:");
    for (let i = 0; i < 5; i++) {
        debug.log(`Tryte ${i}:`, tv.getInt12(i));
    }
    tv.getTrit(0);
    debug.info("First byte value after getTrit(0):", tv.dataview.getUint8(0));
    debug.info("First trit value after getTrit(0):", tv.getTrit(0));
    tv.setTrit(0, -1);
    debug.info("First byte value after setTrit(0, -1):", tv.dataview.getUint8(0));
    debug.info("First trit value after setTrit(0, -1):", tv.getTrit(0));
}
export { runDebug, runDebugTrinaryView };
//# sourceMappingURL=test.js.map