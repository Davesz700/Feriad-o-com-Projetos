import { WarzoneTracker } from "../Interfaces/Adapter/WarzoneTracker.js";

export class CachingWarzoneTracker implements WarzoneTracker {
    private wrappedTracker: WarzoneTracker;
    private cache: Map<string, boolean> = new Map();

    constructor(wrappedTracker: WarzoneTracker, private zoneName: string) {
        this.wrappedTracker = wrappedTracker;
    }

    public trackZone(): void {
        if (this.cache.get(this.zoneName)) {
            console.log(`[CACHE] Usando dados em cache para ${this.zoneName}.`);
            return;
        }
        this.wrappedTracker.trackZone();
        this.cache.set(this.zoneName, true);
    }
}
