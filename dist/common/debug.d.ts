interface iDebug {
    IS_DEBUG_MODE: boolean;
    log(message: string): void;
    info(message: string): void;
    warn(message: string): void;
    error(message: string): void;
}
declare class Debug implements iDebug {
    IS_DEBUG_MODE: boolean;
    private static instance;
    private constructor();
    static getInstance(): Debug;
    log(message: any, ...args: any[]): void;
    info(message: any, ...args: any[]): void;
    warn(message: any, ...args: any[]): void;
    error(message: any, ...args: any[]): void;
}
export declare const debug: Debug;
export {};
//# sourceMappingURL=debug.d.ts.map