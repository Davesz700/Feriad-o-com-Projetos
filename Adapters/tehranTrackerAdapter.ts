import { WarzoneTracker } from "../Interfaces/Adapter/WarzoneTracker.js";
import { TehranTracker } from "../TrackZonesAPIs/TehranTracker.js";

export class TehranTrackerAdapter implements WarzoneTracker{
    private tehranTracker: TehranTracker
    constructor(tehranTracker: TehranTracker){
        this.tehranTracker = tehranTracker
    }
    public static createTehranTrackerAdapter( tracker: TehranTracker): TehranTrackerAdapter{
        return new TehranTrackerAdapter(tracker)
    }
    trackZone(): void {
        this.tehranTracker.getTehranInformation()
    }
}