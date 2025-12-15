type Base3BalancedTokens = "T" | "0" | "1";

interface iTernaryBalancedLogicGates {
    AND(a: string, b: string): string;
    OR(a: string, b: string): string;
    NOT(a: string): string;
    XOR(a: string, b: string): string;
    NAND(a: string, b: string): string;
    NOR(a: string, b: string): string;
}

class TernanryBalancedLogicGates implements iTernaryBalancedLogicGates {
    AND(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens {
        if (a === "0" || b === "0") return "0";
        if (a === "1" && b === "1") return "1";
        if (a === "T" && b === "T") return "T";
        return "T";
    }

    OR(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens {
        if (a === "1" || b === "1") return "1";
        if (a === "0" && b === "0") return "0";
        return "T";
    }

    NOT(a: Base3BalancedTokens): Base3BalancedTokens {
        if (a === "1") return "0";
        if (a === "0") return "1";  
        return "T";
    }

    XOR(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens {
        return this.AND(this.OR(a, b), this.NAND(a, b));
    }

    NAND(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens {
        return this.NOT(this.AND(a, b));
    }

    NOR(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens {
        return this.NOT(this.OR(a, b));
    }

    IMPLIES(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens {
        if (a === "T" && b === "0") return "T";
        if (a === "1") return b;
        return "1";
    }

    IFF(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens {
        return this.AND(this.IMPLIES(a, b), this.IMPLIES(b, a));
    }

    EQ(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens {
        if (a === b) return "1";
        return "0";
    }
}

export type { Base3BalancedTokens, iTernaryBalancedLogicGates };
export { TernanryBalancedLogicGates };