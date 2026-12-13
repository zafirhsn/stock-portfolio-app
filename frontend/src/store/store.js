import { createStore } from "vuex";

export const store = createStore({
  state: {
    token: '',
    user: {
      name: '',
      email: '',
      cash: '',
      transactions: [],
      portfolio: []
    },
    symbols: [],
    ohlc: {}
  }
})
