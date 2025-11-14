/* eslint-disable max-classes-per-file */

class Payment {
  constructor(amount, recipient) {
    this.amount = amount;
    this.recipient = recipient;
    this.status = "pending";
  }
  process() {
    this.status = 'completed';
    return `Payment of $${this.amount} to ${this.recipient} completed`
  }
  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
  }
}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient);
    this.cardNumber = cardNumber;
  }
  process() {
    return super.process() + ` via Credit Card ****${this.cardNumber.slice(-4)}`;
  }
  getDetails() {
    return super.getDetails() + ` (Card: ****${this.cardNumber.slice(-4)})`;
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }
  process() {
    return super.process() + ` via PayPal (${this.email})`;
  }
  getDetails() {
    return super.getDetails() + ` (PayPal: ${this.email})`;
  }
}

const processPayments = (payments) => {
  let sum = 0;
  for (const pay of payments) {
    sum += pay.amount;
    console.log(pay.getDetails());
    console.log(pay.process());
  }
  return sum;
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
