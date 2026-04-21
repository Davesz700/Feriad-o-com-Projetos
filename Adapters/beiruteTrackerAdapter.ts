import { WarzoneTracker } from "../Interfaces/Adapter/WarzoneTracker.js";
import { BeiruteTracker } from "../TrackZonesAPIs/BeiruteTracker.js";

export class BeiruteTrackerAdapter implements WarzoneTracker{
    private beiruteTracker: BeiruteTracker
    constructor(beiruteTracker: BeiruteTracker){
        this.beiruteTracker = beiruteTracker
    }
    public static createBeiruteTrackerAdapter( tracker: BeiruteTracker): BeiruteTrackerAdapter{
        return new BeiruteTrackerAdapter(tracker)
    }
    trackZone(): void {
        this.beiruteTracker.getInfo()
    }
}