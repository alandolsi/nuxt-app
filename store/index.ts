import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: (): { counter: number } => ({
    counter: 0,
  }),
  actions: {
    increment(this: { counter: number }) {
      this.counter++
    },
    decrement(this: { counter: number }) {
      this.counter--
    },
  },
  getters: {
      doubleCounter: (state: { counter: number }) => state.counter * 2,
      squaredCounter: (state: { counter: number }) => state.counter ** 2,
      isEven: (state: { counter: number }) => state.counter % 2 === 0,
      isOdd: (state: { counter: number }) => state.counter % 2 !== 0,
      isPositive: (state: { counter: number }) => state.counter > 0,
      isNegative: (state: { counter: number }) => state.counter < 0,
  },
})