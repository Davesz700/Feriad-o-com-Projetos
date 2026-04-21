import { WarzoneTracker } from "../Interfaces/Adapter/WarzoneTracker.js";

export class Warzone {
    name: string
    tracker: WarzoneTracker
    
    constructor(
        name: string,
        tracker: WarzoneTracker
    ){
        this.name = name
        this.tracker = tracker
    }
    public static createWarzone(name: string, tracker: WarzoneTracker): Warzone{
        return new Warzone(name, tracker)
    }

    public trackZone() : void{
        this.tracker.trackZone()
    }

}