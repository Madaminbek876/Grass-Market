import heroBanner from '../assets/grass/banner-award.jpg'
import apartmentBanner from '../assets/grass/banner-apartment.jpg'
import autoBanner from '../assets/grass/banner-auto.jpg'
import careerBanner from '../assets/grass/banner-career.jpg'
import storeBanner from '../assets/grass/banner-store.jpg'
import alpiImage from '../assets/grass/alpi-5kg.jpg'
import azelitImage from '../assets/grass/azelit.jpg'
import glossImage from '../assets/grass/gloss.jpg'
import evaImage from '../assets/grass/eva.jpg'
import milanaImage from '../assets/grass/milana.jpg'
import mymuseMaskImage from '../assets/grass/current-mymuse-hair-mask.jpg'
import azelitTabletsImage from '../assets/grass/current-azelit-tablets.jpg'

export type Product = {
  slug: string
  article: string
  name: string
  price: string
  old: string
  tag: string
  photo: string
  category: string
}

export type Category = {
  slug: string
  name: string
  subtitle: string
  banner: string
}

export const heroImage = heroBanner

export const categories: Category[] = [
  { slug: 'home', name: 'Для дома', subtitle: 'Уют и чистота каждый день', banner: apartmentBanner },
  { slug: 'beauty', name: 'Косметика', subtitle: 'Красота в каждой детали', banner: storeBanner },
  { slug: 'auto', name: 'Для авто', subtitle: 'Премиальный уход за авто', banner: autoBanner },
  { slug: 'equipment', name: 'Оборудование', subtitle: 'Для автомоек', banner: careerBanner },
  { slug: 'business', name: 'Средства для бизнеса', subtitle: 'Профессиональная чистота', banner: heroBanner },
  { slug: 'promo', name: 'Промо продукция', subtitle: 'Стиль GRASS', banner: storeBanner },
  { slug: 'detailing', name: 'Детейлинг', subtitle: 'Тщательный уход за авто', banner: autoBanner },
  { slug: 'sets', name: 'Наборы', subtitle: 'Всё необходимое вместе', banner: apartmentBanner },
]

export const products: Product[] = [
  { slug: 'alpi-color-5kg', article: 'GM-1001', name: 'Гель-концентрат для цветных вещей ALPI, 5 кг', price: '1.600.000 UZS', old: '2.172.000 UZS', tag: 'ALPI', photo: alpiImage, category: 'home' },
  { slug: 'azelit-kitchen-600ml', article: 'GM-1002', name: 'Чистящее средство для кухни Azelit, 600 мл', price: '180.000 UZS', old: '221.000 UZS', tag: 'AZELIT', photo: azelitImage, category: 'home' },
  { slug: 'alpi-dark-18l', article: 'GM-1003', name: 'Гель для тёмных тканей ALPI, 1,8 л', price: '490.000 UZS', old: '713.000 UZS', tag: 'ALPI', photo: alpiImage, category: 'home' },
  { slug: 'gloss-bathroom-600ml', article: 'GM-1004', name: 'Средство для ванной Gloss, 600 мл', price: '190.000 UZS', old: '278.000 UZS', tag: 'GLOSS', photo: glossImage, category: 'home' },
  { slug: 'eva-flower-5kg', article: 'GM-1005', name: 'Кондиционер для белья EVA flower, 5 кг', price: '633.000 UZS', old: '859.000 UZS', tag: 'EVA', photo: evaImage, category: 'home' },
  { slug: 'milana-oud-rood-300ml', article: 'GM-1006', name: 'Жидкое мыло Milana Oud Rood, 300 мл', price: '200.000 UZS', old: '272.000 UZS', tag: 'MILANA', photo: milanaImage, category: 'beauty' },
  { slug: 'active-foam-pink-6kg', article: 'GM-1007', name: 'Автошампунь Active Foam Pink, 6 кг', price: '1.777.000 UZS', old: '2.412.000 UZS', tag: 'ACTIVE', photo: alpiImage, category: 'auto' },
  { slug: 'interior-kit', article: 'GM-1008', name: 'Набор по уходу за салоном Interior Kit', price: '1.792.000 UZS', old: '2.474.000 UZS', tag: 'DETAIL', photo: glossImage, category: 'auto' },
  { slug: 'mymuse-hair-mask', article: 'GM-1009', name: 'Маска для волос MYMUSE SOS-восстановление', price: '220.000 UZS', old: '275.000 UZS', tag: 'MYMUSE', photo: mymuseMaskImage, category: 'beauty' },
  { slug: 'azelit-dishwasher-tablets-100', article: 'GM-1010', name: 'Таблетки для посудомоечной машины Azelit, 100 шт', price: '360.000 UZS', old: '450.000 UZS', tag: 'AZELIT', photo: azelitTabletsImage, category: 'home' },
]
