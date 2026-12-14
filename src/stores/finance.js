import { defineStore } from 'pinia'

export const useFinanceStore = defineStore('finance', {
  state: () => ({
    invoices: [],
    financialRecords: [],
  }),
})
