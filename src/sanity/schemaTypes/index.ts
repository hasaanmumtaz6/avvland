import { type SchemaTypeDefinition } from 'sanity'
import {bannerType} from './bannerType'
import {heroBannerType} from './heroBannerType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [bannerType, heroBannerType],
}
