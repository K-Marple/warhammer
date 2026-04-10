import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Subject } from "rxjs";
import { Miniature } from "./miniature.model";

@Injectable({
    providedIn: "root",
})
export class MiniatureService {
    miniatureSelectedEvent = new Subject<Miniature>();
    miniatureChangedEvent = new Subject<Miniature[]>();

    private miniatures: Miniature[] = [];
    private maxMiniatureId: number;

    constructor(private http: HttpClient) {}

    getMiniatures() {
        this.http.get<Miniature[]>(
            "http://localhost:3000/miniatures"
        ).subscribe(
            (miniatures: Miniature[]) => {
                this.miniatures = miniatures;
                this.maxMiniatureId = this.getMaxId();
                this.miniatures.sort((mini1, mini2) => {
                    if (mini1.name < mini2.name) return -1;
                    if (mini1.name > mini2.name) return 1;
                    return 0;
                })
                this.miniatureChangedEvent.next(this.miniatures.slice());
            },
            (error: any) => {
                console.error(error);
            }
        );
    }

    getMiniature(index:number) {
        return this.miniatures[index];
    }

    storeMiniatures(miniatures: Miniature[]) {
        const miniaturesString = JSON.stringify(miniatures);
        const headers = new HttpHeaders({"Content-Type": "application/json"});
        this.http.put(
            "http://localhost:3000/miniatures",
            miniaturesString,
            { headers: headers }
        ).subscribe(() => {
            this.miniatureChangedEvent.next(this.miniatures.slice());
        });
    }
    
    addMiniature(newMiniature: Miniature) {
        if (!newMiniature) {
            return;
        }
        newMiniature.id = "";
        const headers = new HttpHeaders({"Content-Type": "application/json"});
        this.http.post<{message: String, miniature: Miniature}>(
            "http://localhost:3000/miniatures", 
            newMiniature, 
            { headers: headers }
        )
        .subscribe((responseData) => {
            this.miniatures.push(responseData.miniature);
            this.sortAndSend();
        });
    }
    
    updateMiniature(originalMiniature: Miniature, newMiniature: Miniature) {
        if (!originalMiniature || !newMiniature) {
            return;
        }
        const pos = this.miniatures.findIndex(m => m.id === originalMiniature.id)
        if (pos < 0) {
            return;
        }
        newMiniature.id = originalMiniature.id;
        //newMiniature._id = originalMiniature._id;
        const headers = new HttpHeaders({"Content-Type": "application/json"});
        this.http.put(
            "http://localhost:3000/miniatures/" + originalMiniature.id,
            newMiniature,
            { headers: headers }
        ).subscribe(
            (response: Response) => {
                this.miniatures[pos] = newMiniature;
                this.sortAndSend();
            }
        );
    }
    
    deleteMiniature(miniature: Miniature) {
      if (!miniature) {
        return;
      }
      const pos = this.miniatures.findIndex(m => m.id === miniature.id);
      if (pos < 0) {
        return;
      }
      this.http.delete("http://localhost:3000/miniatures/" + miniature.id)
        .subscribe(
            (response: Response) => {
                this.miniatures.splice(pos, 1);
                this.sortAndSend();
            }
        );
    }
    
  getMaxId(): number {
    let maxId = 0;
    for (let miniature of this.miniatures) {
      const currentId = parseInt(miniature.id, 10);
      if (currentId > maxId) {
        maxId = currentId;
      }
    }
    return maxId;
  }

  sortAndSend() {
    this.miniatures.sort((mini1, mini2) => mini1.name.localeCompare(mini2.name));
    this.miniatureChangedEvent.next(this.miniatures.slice());
  }
}