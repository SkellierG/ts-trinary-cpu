interface iDebug {
    IS_DEBUG_MODE: boolean;
    log(message: string): void;
    info(message: string): void;
    warn(message: string): void;
    error(message: string): void;
}

class Debug implements iDebug {

    public IS_DEBUG_MODE: boolean = false;

    private static instance: Debug;

    private constructor() {}


    static getInstance(): Debug {
        if (!Debug.instance) {
            Debug.instance = new Debug();
        }
        return Debug.instance;
    }

    log(message: any, ...args: any[]): void {
        if (!this.IS_DEBUG_MODE) return;
        console.log("[LOG]: ", message, ...args);
    }

    info(message: any, ...args: any[]): void {
        if (!this.IS_DEBUG_MODE) return;
        console.info("[INFO]: ", message, ...args);
    }

    warn(message: any, ...args: any[]): void {
        if (!this.IS_DEBUG_MODE) return;
        console.warn("[WARN]: ", message, ...args);
    }

    error(message: any, ...args: any[]): void {
        if (!this.IS_DEBUG_MODE) return;
        console.error("[ERROR]: ", message, ...args);
    }
}

export const debug = Debug.getInstance();