class TernanryBalancedLogicGates {
    AND(a, b) {
        if (a === "0" || b === "0")
            return "0";
        if (a === "1" && b === "1")
            return "1";
        if (a === "T" && b === "T")
            return "T";
        return "T";
    }
    OR(a, b) {
        if (a === "1" || b === "1")
            return "1";
        if (a === "0" && b === "0")
            return "0";
        return "T";
    }
    NOT(a) {
        if (a === "1")
            return "0";
        if (a === "0")
            return "1";
        return "T";
    }
    XOR(a, b) {
        return this.AND(this.OR(a, b), this.NAND(a, b));
    }
    NAND(a, b) {
        return this.NOT(this.AND(a, b));
    }
    NOR(a, b) {
        return this.NOT(this.OR(a, b));
    }
    IMPLIES(a, b) {
        if (a === "T" && b === "0")
            return "T";
        if (a === "1")
            return b;
        return "1";
    }
    IFF(a, b) {
        return this.AND(this.IMPLIES(a, b), this.IMPLIES(b, a));
    }
    EQ(a, b) {
        if (a === b)
            return "1";
        return "0";
    }
}
export { TernanryBalancedLogicGates };
//# sourceMappingURL=logic-gates.js.map