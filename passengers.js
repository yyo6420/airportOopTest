import { getRandomInt } from "./tickets.js";
export class RegularPassenger {
  name;
  id;
  money;
  workplace;
  combina;

  constructor(name, money, workplace, combina) {
    this.name = name || "anonimi";
    this.id = getRandomInt(1, 999);
    this.money = money;
    this.workplace = workplace || "muvtal";
    this.combina = combina || false;
  }

  hasCombina() {
    if (!this.combina) {
      console.log("You have no combina :(");
      return false;
    }
    return true;
  }
}

export class StudentPassenger extends RegularPassenger {
  studyPlace;
  constructor(name, id, money, studyPlace) {
    super(name, id, money);
    this.studyPlace = studyPlace;
  }
}
