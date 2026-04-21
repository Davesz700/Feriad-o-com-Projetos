import { Warzone } from "../GeneralClasses/Warzone.js";
import { BeiruteTrackerAdapter } from "../Adapters/beiruteTrackerAdapter"
import { BeiruteTracker } from "../TrackZonesAPIs/BeiruteTracker.js"
import { TelavivTracker } from "../TrackZonesAPIs/TelavivTracker.js"
import { TelavivTrackerAdapter } from "../Adapters/telavivTrackerAdapter"
import { TehranTrackerAdapter } from "../Adapters/tehranTrackerAdapter"
import { TehranTracker } from "../TrackZonesAPIs/TehranTracker.js"
import { WarzoneObserver } from "../Interfaces/observer/observer"
import { ServerProxy } from "../Proxy/Proxy"

export class Server{
    private static instance: Server
    private areas: Warzone []
    private observer?: WarzoneObserver 
    private constructor(){
        var beirute = Warzone.createWarzone("Beirute", BeiruteTrackerAdapter.createBeiruteTrackerAdapter(new BeiruteTracker))
        var telaviv = Warzone.createWarzone("Telaviv", TelavivTrackerAdapter.createTelavivTrackerAdapter(new TelavivTracker))
        var tehran = Warzone.createWarzone("Tehran", TehranTrackerAdapter.createTehranTrackerAdapter(new TehranTracker))
        this.areas = [beirute, telaviv, tehran]

    }
    public static getInstance() : Server{
        if (Server.instance != null){
            return Server.instance
        }else{
            return new Server()
        }
    }
    public getAreas(): Warzone[]{
        return this.areas
    }
    public setObserver(observer: ServerProxy) : void{
        this.observer = observer
    }
    public addArea(warzone: Warzone): void {
        this.areas.push(warzone);
    }
    public removeArea(name: string): void {
        this.areas = this.areas.filter(w => w.name !== name);
    }
}