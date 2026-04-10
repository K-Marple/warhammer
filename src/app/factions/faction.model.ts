export class Faction {
    public id: string;
    public name: string;
    public img: string;
    public affiliation: string;

    constructor(
        id:string, 
        name:string, 
        img:string, 
        affiliation: string
    ) {
        this.id = id;
        this.name = name;
        this.img = img;
        this.affiliation = affiliation;
    }
}