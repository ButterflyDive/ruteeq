// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { NitroApp } from 'nitropack'
import { startDailyAnalysisScheduler, stopDailyAnalysisScheduler } from '../utils/trade-history-analyzer'

export default defineNitroPlugin((nitroApp: NitroApp) => {
  startDailyAnalysisScheduler()
  nitroApp.hooks.hook('close', () => {
    stopDailyAnalysisScheduler()
  })
})
