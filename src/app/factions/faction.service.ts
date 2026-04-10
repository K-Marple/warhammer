import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Subject } from "rxjs";
import { Faction } from "./faction.model";

@Injectable({
    providedIn: "root",
})
export class FactionService {
    factionSelectedEvent = new Subject<Faction>();
    factionChangedEvent = new Subject<Faction[]>();

    private factions: Faction[] = [];
    private maxFactionId: number;

    constructor(private http: HttpClient) {}

    getFactions() {
        this.http.get<Faction[]>(
            "http://localhost:3000/factions"
        ).subscribe(
            (factions: Faction[]) => {
                this.factions = factions;
                console.log(factions);
                this.maxFactionId = this.getMaxId();
                this.factions.sort((fact1, fact2) => {
                    if (fact1.name < fact2.name) return -1;
                    if (fact1.name > fact2.name) return 1;
                    return 0;
                })
                this.factionChangedEvent.next(this.factions.slice());
            },
            (error: any) => {
                console.error(error);
            }
        );
    }

    getFaction(index:number) {
        return this.factions[index];
    }

    storeFactions(factions: Faction[]) {
        const factionsString = JSON.stringify(factions);
        const headers = new HttpHeaders({"Content-Type": "application/json"});
        this.http.put(
            "http://localhost:3000/factions",
            factionsString,
            { headers: headers }
        ).subscribe(() => {
            this.factionChangedEvent.next(this.factions.slice());
        });
    }
    
    addFaction(newFaction: Faction) {
        if (!newFaction) {
            return;
        }
        newFaction.id = "";
        const headers = new HttpHeaders({"Content-Type": "application/json"});
        this.http.post<{message: String, faction: Faction}>(
            "http://localhost:3000/factions", 
            newFaction, 
            { headers: headers }
        )
        .subscribe((responseData) => {
            this.factions.push(responseData.faction);
            this.sortAndSend();
        });
    }
    
    updateFaction(originalFaction: Faction, newFaction: Faction) {
        if (!originalFaction || !newFaction) {
            return;
        }
        const pos = this.factions.findIndex(m => m.id === originalFaction.id)
        if (pos < 0) {
            return;
        }
        newFaction.id = originalFaction.id;
        //newFaction._id = originalFaction._id;
        const headers = new HttpHeaders({"Content-Type": "application/json"});
        this.http.put(
            "http://localhost:3000/factions/" + originalFaction.id,
            newFaction,
            { headers: headers }
        ).subscribe(
            (response: Response) => {
                this.factions[pos] = newFaction;
                this.sortAndSend();
            }
        );
    }
    
    deleteFaction(faction: Faction) {
      if (!faction) {
        return;
      }
      const pos = this.factions.findIndex(m => m.id === faction.id);
      if (pos < 0) {
        return;
      }
      this.http.delete("http://localhost:3000/factions/" + faction.id)
        .subscribe(
            (response: Response) => {
                this.factions.splice(pos, 1);
                this.sortAndSend();
            }
        );
    }
    
  getMaxId(): number {
    let maxId = 0;
    for (let faction of this.factions) {
      const currentId = parseInt(faction.id, 10);
      if (currentId > maxId) {
        maxId = currentId;
      }
    }
    return maxId;
  }

  sortAndSend() {
    this.factions.sort((fact1, fact2) => fact1.name.localeCompare(fact2.name));
    this.factionChangedEvent.next(this.factions.slice());
  }
}