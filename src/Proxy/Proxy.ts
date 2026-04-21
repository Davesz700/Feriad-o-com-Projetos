import { WarzoneObserver } from "../Interfaces/observer/observer.js";
import { Server } from "../Singleton/Server.js";
import { Client } from "../GeneralClasses/client.js";
import { Warzone } from "../GeneralClasses/Warzone.js";
import { WarzoneTracker } from "../Interfaces/Adapter/WarzoneTracker.js";

export class ServerProxy implements WarzoneObserver{
    private base: Server
    private subscribers: Map<string, Client[]> = new Map()
    
    constructor(){
        this.base = Server.getInstance()
        this.base.setObserver(this)
        this.base.getAreas().forEach(wa => this.subscribers.set(wa.name,[]))
    }

    subscribe(warzone: string, client: Client){
        if(!this.subscribers.has(warzone)){
            console.log("ERROR! This zone doesnt exists.")
            return
        }
        this.subscribers.get(warzone)?.push(client)
    }
    update(warzone: string): void {
        const list = this.subscribers.get(warzone)
        if(list){
            list.forEach(l => l.notify(`Update in ${warzone}`))
        }
    }
    seeAvailableAreas(): void{
        this.base.getAreas().forEach(w => console.log(w.name))
    }

    public addWarzone(name: string, tracker: WarzoneTracker, decorators?: (new (tracker: WarzoneTracker, ...args: any[]) => WarzoneTracker)[]): void {
        if(this.base.getAreas().some(w => w.name === name)){
            console.log(`Zona ${name} já existe.`);
            return;
        }
        let finalTracker = tracker;
        
        if (decorators) {
            decorators.forEach(DecoratorClass => {
                finalTracker = new DecoratorClass(finalTracker, name);
            });
        }
        
        const newWarzone = Warzone.createWarzone(name, finalTracker);
        this.base.addArea(newWarzone);
        this.subscribers.set(name, []);
        console.log(`Zona ${name} adicionada${decorators ? " com decorators" : ""} via Facade.`);
    }
    public removeWarzone(name: string): void {
        if (this.subscribers.has(name)) {
            this.subscribers.delete(name);
            this.base.removeArea(name);
            console.log(`Zona ${name} removida via Facade.`);
        } else {
            console.log(`Zona ${name} não encontrada.`);
        }
    }

    public trackAllZones(): void {
        const areas = this.base.getAreas();
        if (areas.length === 0) {
            console.log("Nenhuma zona para rastrear.");
            return;
        }
        console.log("Iniciando rastreamento de todas as zonas via Facade...");
        areas.forEach(warzone => {
            warzone.trackZone();
            this.update(warzone.name);
        });
        console.log("Rastreamento concluído.");
    }

    public trackZone(name: string): void {
        const areas = this.base.getAreas();
        const warzone = areas.find(w => w.name === name);
        if (warzone) {
            warzone.trackZone();
            this.update(name);
        } else {
            console.log(`Zona ${name} não encontrada.`);
        }
    }
}
