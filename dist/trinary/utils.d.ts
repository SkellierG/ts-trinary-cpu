type Base27BalancedToken = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M" | "N" | "0" | "O" | "P" | "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z";
type Base27String = `${Base27BalancedToken}${Base27BalancedToken}` | `${Base27BalancedToken}${Base27BalancedToken}${Base27BalancedToken}` | `${Base27BalancedToken}` | `${Base27BalancedToken}${Base27BalancedToken}${string}`;
declare function Oτ(str: Base27String): number;
export type { Base27String, Base27BalancedToken };
export { Oτ };
//# sourceMappingURL=utils.d.ts.map