function getRandomInt(minimum, maximum) {
  const minCeiled = Math.ceil(minimum);
  const maxFloored = Math.floor(maximum);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

export class RegularTicket {
  ticketNumber = getRandomInt(1000, 1999);
  owner = null;

  constructor(price) {
    this.price = price;
  }

  getTicketNumber() {
    return this.ticketNumber;
  }
}

export class VipTicket {
  ticketNumber = getRandomInt(2000, 2999);
  owner = null;

  constructor(price) {
    this.price = price;
  }

  getTicketNumber() {
    return this.ticketNumber;
  }
}
