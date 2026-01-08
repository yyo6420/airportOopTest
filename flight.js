import { getRandomInt, RegularTicket, VipTicket } from "./tickets.js";
export class Flight {
  flightName;
  airline;
  flightnNumber;
  maximumPassengers;
  regularTicketAmount;
  vipTicketAmount;
  regularTicketPrice;
  vipTicketPrice;
  ticketList;

  constructor(
    flightName,
    airline,
    maximumPassengers,
    regularTicketPrice,
    vipTicketPrice
  ) {
    this.flightName = flightName;
    this.airline = airline;
    this.flightnNumber = getRandomInt(100, 600);
    this.maximumPassengers = maximumPassengers;
    this.regularTicketAmount = maximumPassengers * 0.9;
    this.vipTicketAmount = maximumPassengers * 0.1;
    this.regularTicketPrice = regularTicketPrice;
    this.vipTicketPrice = vipTicketPrice;
    this.ticketList = [];
  }

  createRegularTicket(price) {
    if (this.ticketList.length === this.regularTicketAmount) {
      throw new Error("No tickets left :(");
    }

    const newRegularTicket = new RegularTicket(price);
    this.ticketList.push(newRegularTicket.ticketNumber);
  }

  createVipTicket(price) {
    if (this.ticketList.length === this.vipTicketAmount) {
      throw new Error("No tickets left :(");
    }

    const newVipTicket = new VipTicket(price);
    this.ticketList.push(newVipTicket.ticketNumber);
  }

  getRegularTicketLeftAmount() {
    const regularTickets = this.ticketList.filter(
      (ticket) => ticket instanceof RegularTicket
    );
    return this.regularTicketAmount - regularTickets.length;
  }
  getVipTicketLeftAmount() {
    const vipTickets = this.ticketList.filter(
      (ticket) => ticket instanceof VipTicket
    );
    return this.vipTicketAmount - vipTickets.length;
  }
}
