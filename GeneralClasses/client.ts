import { ServerProxy } from "../Proxy/Proxy.js";
import { LoggingWarzoneTracker } from "../Decorator/LoggingWarzoneTracker.js";
import { CachingWarzoneTracker } from "../Decorator/CachingWarzoneTracker.js";
import { BeiruteTrackerAdapter } from "../Adapters/beiruteTrackerAdapter.js";
import { BeiruteTracker } from "../TrackZonesAPIs/BeiruteTracker.js";

export class Client{
    public notify(message: string){
        console.log(message)
    }

    public manageWarzones() {
        const facade = new ServerProxy();
        facade.seeAvailableAreas();
        
        const tracker = BeiruteTrackerAdapter.createBeiruteTrackerAdapter(new BeiruteTracker());
        
        // Sem decorators
        facade.addWarzone("ZonaSimples", tracker);
        
        // Com logging
        facade.addWarzone("ZonaComLog", tracker, [LoggingWarzoneTracker]);
        
        // Com logging e caching
        facade.addWarzone("ZonaCompleta", tracker, [LoggingWarzoneTracker, CachingWarzoneTracker]);
        
        facade.subscribe("Beirute", this);
        
        facade.trackAllZones();
    }
}