import { debug } from "../common/debug.js";

type Base27BalancedToken = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M" | "N" | "0" | "O" | "P" | "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z";

const BASE_27_BALANCED_DIGITS: Base27BalancedToken[] = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "0", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

type Base27String = `${Base27BalancedToken}${Base27BalancedToken}` | `${Base27BalancedToken}${Base27BalancedToken}${Base27BalancedToken}` | `${Base27BalancedToken}` | `${Base27BalancedToken}${Base27BalancedToken}${string}`


function TernarytoDecimal(str: Base27BalancedToken) {
    switch (str) {
        case "A":
            return -13;
        case "B":
            return -12;
        case "C":
            return -11;
        case "D":
            return -10;
        case "E":
            return -9;
        case "F":
            return -8;
        case "G":
            return -7;
        case "H":
            return -6;
        case "I":
            return -5;
        case "J":
            return -4;
        case "K":
            return -3;
        case "L":
            return -2;
        case "M":
            return -1;
        case "0":
            return 0;
        case "N":
            return 1;
        case "O":
            return 2;
        case "P":
            return 3;
        case "Q":
            return 4;
        case "R":
            return 5;
        case "S":
            return 6;
        case "T":
            return 7;
        case "U":
            return 8;
        case "V":
            return 9;
        case "W":
            return 10;
        case "X":
            return 11;
        case "Y":
            return 12;
        case "Z":
            return 13;

        default:
            return 0;
    }
}

function Oτ(str: Base27String): number {
    debug.info("Oτ:", str);

    let parsed_string: string = ((str.toUpperCase()).split("")).reduce((previous: string, value: string, index: number, _: string[]): string => {
        // debug.log("Previous:", previous, "Value:", value, "Index:", index);

        if (previous === "0") {
            return value;
        }
        return previous + value;
    }).toString();

    // debug.info("Parsed string:", parsed_string);

    let result = 0;
    for (let i = 0; i < parsed_string.length; i++) {
        const digit = parsed_string.charAt(i) as Base27BalancedToken;
        const decimal_digit = TernarytoDecimal(digit);
        result = result * 14 + decimal_digit;
        debug.info(`After processing digit`, digit, `decimal`, decimal_digit, `): result = `, result);
    }

    debug.info("Oτ(str) final result:", result, "\n\n\n");

    return result;
}

export type { Base27String, Base27BalancedToken };
export { Oτ };