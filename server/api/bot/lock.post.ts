// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// ==================== 当前浏览器敏感操作锁定 ====================
import { defineEventHandler } from 'h3'
import { clearOperationSession } from '../../utils/operation-auth'

export default defineEventHandler(event => {
  clearOperationSession(event)
  return { success: true }
})
