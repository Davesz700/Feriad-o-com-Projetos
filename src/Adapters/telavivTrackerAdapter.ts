import { WarzoneTracker } from "../Interfaces/Adapter/WarzoneTracker.js";
import { TelavivTracker } from "../TrackZonesAPIs/TelavivTracker.js";

export class TelavivTrackerAdapter implements WarzoneTracker{
    private telavivTracker: TelavivTracker
    constructor(telavivTracker: TelavivTracker){
        this.telavivTracker = telavivTracker
    }
    public static createTelavivTrackerAdapter( tracker: TelavivTracker): TelavivTrackerAdapter{
        return new TelavivTrackerAdapter(tracker)
    }
    trackZone(): void {
        this.telavivTracker.getTelavivStatus()
    }
}