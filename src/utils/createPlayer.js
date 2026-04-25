export default function createPlayer({ startBank }) {
  return {
    name: "nickname",
    bank: startBank,
    bet: 0,
    enters: 1,
    isMove: false,
    initialBet: 0,

    setBet(value) {
      if (this.bank - value < 0) return;

      this.bank -= value;
      this.bet += value;
    },
    resetBet(initValue = 0) {
      this.bank += this.bet - initValue;
      this.bet = initValue;
    },

    move() {
      this.isMove = true;
    },
    dontmove() {
      this.isMove = false;
    },
  };
}
