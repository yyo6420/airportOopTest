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
}