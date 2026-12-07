// free signals: https://194-242-56-10.sslip.io/m/gh
// ==================== 盘口服务生命周期 ====================
import { orderBookHub } from '../utils/order-book-hub'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('close', () => { orderBookHub.close() })
})
