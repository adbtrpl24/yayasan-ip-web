import { Archive } from './ArchiveBlock/config'
import { CallToAction } from './CallToAction/config'
import { CardInfoBlock } from './CardInfo/config'
import { Content } from './Content/config'
import { FAQBlock } from './FAQ/config'
import { HeroBlock } from './Hero/config'
import { MediaBlock } from './MediaBlock/config'

/**
 * Registry semua blocks yang tersedia untuk Pages collection.
 * Untuk menambah block baru, cukup import dan tambahkan ke array ini.
 * Tidak perlu mengubah Pages/index.ts atau file lain.
 */
export const pageBlocks = [
  HeroBlock,
  CallToAction,
  Content,
  MediaBlock,
  Archive,
  CardInfoBlock,
  FAQBlock,
]
export { CardInfoBlock, FAQBlock }
