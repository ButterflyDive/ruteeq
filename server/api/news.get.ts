// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// ==================== 重要快讯接口 ====================
import { getLatestNews } from '../utils/news'

export default defineEventHandler(() => getLatestNews())
