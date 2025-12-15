class Debug {
    IS_DEBUG_MODE = false;
    static instance;
    constructor() { }
    static getInstance() {
        if (!Debug.instance) {
            Debug.instance = new Debug();
        }
        return Debug.instance;
    }
    log(message, ...args) {
        if (!this.IS_DEBUG_MODE)
            return;
        console.log("[LOG]: ", message, ...args);
    }
    info(message, ...args) {
        if (!this.IS_DEBUG_MODE)
            return;
        console.info("[INFO]: ", message, ...args);
    }
    warn(message, ...args) {
        if (!this.IS_DEBUG_MODE)
            return;
        console.warn("[WARN]: ", message, ...args);
    }
    error(message, ...args) {
        if (!this.IS_DEBUG_MODE)
            return;
        console.error("[ERROR]: ", message, ...args);
    }
}
export const debug = Debug.getInstance();
//# sourceMappingURL=debug.js.map