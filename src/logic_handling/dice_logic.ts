export class DiceLogic {
    
    rollDice(num: number, face: number, bonus: number): string {
        console.log("Rolling dice: " + num + " " + face + " " + bonus);
        let total: number = 0;

        for (let i = 0; i < num; i++) {
            let r = this.randomRoll(1, face);

            if (face === 20) {
                if (r === 20) return "20 (Natural)";
                if (r === 1) return "1 (Natural)";
            }

            total += r;
            r = 0;
        }

        return (total + bonus).toString();
    }

    rollAdv(bonus: number): string {
        console.log("Rolling with advantage");

        let r1 = this.rollTwenty();
        let r2 = this.rollTwenty();

        if (r1 === 20 || r2 === 20) return "20 (Natural)";
        if (r1 === 1 && r2 === 1) return "1 (Natural)";

        r1 += bonus;
        r2 += bonus;

        return (Math.max(r1, r2)).toString();
    }

    rollDis(bonus: number): string {
        console.log("Rolling with disadvantage");

        let r1 = this.rollTwenty();
        let r2 = this.rollTwenty();

        if (r1 === 1 || r2 === 1) return "1 (Natural)";
        if (r1 === 20 && r2 === 20) return "20 (Natural)";

        r1 += bonus;
        r2 += bonus;

        return (Math.min(r1, r2)).toString();
    }

    testRolls(): void {
        console.clear();
        console.log(this.rollDice(3, 8, 1))
        // console.log(this.rollAdv(0))
        // console.log(this.rollDis(0))
    }

    private rollTwenty(): number {
        return this.randomRoll(1, 20);
    }

    // THIS IS INCLUSIVE ON BOTH ENDS
    private randomRoll(min: number, max: number): number {
        return Math.floor(min + (max - min + 1) * Math.random());
    }
}