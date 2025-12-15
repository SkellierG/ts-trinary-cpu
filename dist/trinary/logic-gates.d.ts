type Base3BalancedTokens = "T" | "0" | "1";
interface iTernaryBalancedLogicGates {
    AND(a: string, b: string): string;
    OR(a: string, b: string): string;
    NOT(a: string): string;
    XOR(a: string, b: string): string;
    NAND(a: string, b: string): string;
    NOR(a: string, b: string): string;
}
declare class TernanryBalancedLogicGates implements iTernaryBalancedLogicGates {
    AND(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens;
    OR(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens;
    NOT(a: Base3BalancedTokens): Base3BalancedTokens;
    XOR(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens;
    NAND(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens;
    NOR(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens;
    IMPLIES(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens;
    IFF(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens;
    EQ(a: Base3BalancedTokens, b: Base3BalancedTokens): Base3BalancedTokens;
}
export type { Base3BalancedTokens, iTernaryBalancedLogicGates };
export { TernanryBalancedLogicGates };
//# sourceMappingURL=logic-gates.d.ts.map