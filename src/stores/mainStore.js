import { defineStore } from "pinia";
import createPlayer from "@/utils/createPlayer";

export const useMainStore = defineStore("mainStore", {
  state: () => ({
    CHIPS_DENOMINATION: {
      10: "#f0a020",
      20: "#e11d45",
      50: "#1e4e98",
      100: "#0e854d",
      500: "#36353a",
    },

    startBank: 500,

    // Заполняются при инициализации
    CHIPS_VALUES: [],
    players: [],

    isRoundStarted: false,
    rounds: 0,
    pokerStage: 0,
    POKER_STAGES: ["Pre-flop", "Flop", "Turn", "River"],

    dealerPlayerId: 0,
    movingPlayerId: 0,
    biggestBetPlayerId: 0,

    bank: 0,

    isSettingsOpened: true,
  }),

  actions: {
    // setings
    toggleSettings() {
      this.isSettingsOpened = !this.isSettingsOpened;
    },
    closeSettings() {
      this.isSettingsOpened = false;
    },

    // Внесение первых значений в стор
    init() {
      this.CHIPS_VALUES = Object.keys(this.CHIPS_DENOMINATION).map((i) => +i);

      // Создаем первых двух игроков (ведь в покер можно играть от двух игроков)
      this.addPlayer();
      this.addPlayer();
    },

    // common buttons
    addPlayer() {
      this.players.push(createPlayer({ startBank: this.startBank }));
    },
    startRound() {
      this.isRoundStarted = true;
      this.rounds++;

      // Начальные ставки
      this.players[this._getSmallBlindId()].setBet(this.CHIPS_VALUES[0]);
      this.players[this._getBigBlindId()].setBet(this.CHIPS_VALUES[1]);

      // player who will move
      this.movingPlayerId = (this.dealerPlayerId + 3) % this.players.length;
      this.players[this.movingPlayerId].move(); // first mover

      this.setBank();
    },
    _getSmallBlindId() {
      return (this.dealerPlayerId + 1) % this.players.length;
    },
    _getBigBlindId() {
      return (this.dealerPlayerId + 2) % this.players.length;
    },

    setBank() {
      this.bank = this.players.reduce((acc, i) => {
        return (acc += i.bet);
      }, 0);
    },

    passTheMove() {
      this.players[this.movingPlayerId].dontmove();
      this.movingPlayerId = (this.movingPlayerId + 1) % this.players.length;
      this.players[this.movingPlayerId].move();
    },

    // Стадии игры
    getPokerStage() {
      return this.POKER_STAGES[this.pokerStage];
    },
    nextPokerStage() {
      this.pokerStage = (this.pokerStage + 1) % this.POKER_STAGES.length;

      // Всегда первый ходит диллер
      this.movingPlayerId = this.dealerPlayerId;
      this.biggestBetPlayerId = this.dealerPlayerId;
    },

    // chips
    endBet() {
      const biggestBet = this.players.reduce((acc, i) => {
        return Math.max(acc, i.bet);
      }, 0);

      const movingPlayer = this.players[this.movingPlayerId];

      // Ставка меньше самой большой
      if (movingPlayer.bet < biggestBet) {
        return;
      } else if (movingPlayer.bet > biggestBet) {
        this.biggestBetPlayerId = this.movingPlayerId;
      }

      this.setBank();
      this.passTheMove();

      // Ставки уравнены и ход перешел к
      // Тому, кто первый поставил больше всех
      if (
        this.players.every((i) => i.bet === this.players[0].bet) &&
        this.movingPlayerId === this.biggestBetPlayerId
      )
        this.nextPokerStage();
    },
    setBet(value) {
      this.players[this.movingPlayerId].setBet(value);
    },
    resetBet() {
      this.players[this.movingPlayerId].resetBet(
        this.movingPlayerId === this._getSmallBlindId()
          ? this.CHIPS_VALUES[0]
          : this.movingPlayerId === this.bigBlindId
          ? this.CHIPS_VALUES[1]
          : 0
      );
    },
  },
});

// большой блайнд не может рейзить первый раунд если все уравняли
