import { WarzoneTracker } from "../Interfaces/Adapter/WarzoneTracker.js";

export class LoggingWarzoneTracker implements WarzoneTracker {
    private wrappedTracker: WarzoneTracker;

    constructor(wrappedTracker: WarzoneTracker) {
        this.wrappedTracker = wrappedTracker;
    }

    public trackZone(): void {
        console.log("[LOG] Iniciando rastreamento...");
        this.wrappedTracker.trackZone();
        console.log("[LOG] Rastreamento concluído.");
    }
}
