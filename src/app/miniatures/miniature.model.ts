export class Miniature {
    public id: string;
    public factionId: string;
    public name: string;
    public img: string;
    public own: boolean;
    public points_value: string;
    public movement: string;
    public weapon_skill: string;
    public ballistic_skill: string;
    public strength: string;
    public toughness: string;
    public wounds: string;
    public attacks: string;
    public leadership: string;
    public save: string;

    constructor(
        id:string, 
        factionId: string,
        name:string, 
        img:string, 
        own:boolean,
        points_value:string, 
        movement:string, 
        weapon_skill:string, 
        ballistic_skill:string, 
        strength:string, 
        toughness:string, 
        wounds:string, 
        attacks:string, 
        leadership:string, 
        save:string
    ) {
        this.id = id;
        this.factionId = factionId;
        this.name = name;
        this.img = img;
        this.own = own;
        this.points_value = points_value;
        this.movement = movement;
        this.weapon_skill = weapon_skill;
        this.ballistic_skill = ballistic_skill;
        this.strength = strength;
        this.toughness = toughness;
        this.wounds = wounds;
        this.attacks = attacks;
        this.leadership = leadership;
        this.save = save;
    }
}