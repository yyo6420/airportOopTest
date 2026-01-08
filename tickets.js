export function getRandomInt(minimum, maximum) {
  const minCeiled = Math.ceil(minimum);
  const maxFloored = Math.floor(maximum);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

export class RegularTicket {
  price;
  ticketNumber;
  owner;

  constructor(price, owner) {
    this.price = price;
    this.ticketNumber = getRandomInt(1000, 1999);
    this.owner = owner;
  }

  priceValidation() {
    if (!this.price || isNaN(this.price)) {
      throw Error("price must be a number");
      return false;
    }
    return true;
  }

  getTicketNumber() {
    return this.ticketNumber;
  }
}

export class VipTicket extends RegularTicket {
  benefitsList;
  ticketNumber;
  constructor(price, owner) {
    super(price, owner);
    this.ticketNumber = getRandomInt(2000, 2999);
    this.benefitsList = ["Free alcohol", "Free food", "Hot towels"];
  }
}
