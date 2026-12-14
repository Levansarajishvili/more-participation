import { slugify } from '../slug.js';

import { tbilisi } from './helpers.js';

/** @typedef {import('../model.js').Video} Video */
/** @typedef {import('../taxonomy.js').VideoCategory} VideoCategory */

/**
 * VideosPage / HomePage დაფების ექვსი ისტორია. ხანგრძლივობა დაფის `[04:30]`-ის მსგავსი
 * სინთეზური რიცხვია (წამებში), რომ ფლეიერის პროგრესი შემოწმდეს.
 *
 * F10: წყარო — YouTube; რეალური id არ ვიცით, ამიტომ `[YouTube-ის id]` (ფორმატით არავალიდური →
 * ფლეიერი ჩანაცვლების ჩარჩოს ხატავს, ჩართვა `aria-disabled` + მიზეზი). კადრი YouTube-ისაა
 * (ორგანიზაცია YouTube Studio-ში ირჩევს — ფოტოს წესები იქაც ვრცელდება), ამიტომ `poster` აღარ არის.
 * @type {{ title: string, slugFrom: string, excerpt: string, category: VideoCategory,
 *   role: string, duration: number, featured?: boolean }[]}
 */
const ENTRIES = [
  {
    title: '[სახელი: როგორ გავხდი ვებ-დეველოპერი]',
    slugFrom: 'rogor gavkhdi veb-developeri',
    excerpt:
      '[პირველი კურსიდან პირველ კონტრაქტამდე — რა გამოდგა ყველაზე რთული, ვინ დამეხმარა და რას ვურჩევდი მათ, ვინც ახლა იწყებს.]',
    category: 'career',
    role: '[ვებ-დეველოპერი]',
    duration: 270,
    featured: true,
  },
  {
    title: '[სპორტი, რომელმაც ცხოვრება შეცვალა]',
    slugFrom: 'sporti-romelmats-tskhovreba-shetsvala',
    excerpt: '[ადაპტირებული კალათბურთი: პირველი ვარჯიშიდან პირველ ოფიციალურ მატჩამდე.]',
    category: 'sport',
    role: '[ადაპტირებული კალათბურთი]',
    duration: 192,
  },
  {
    title: '[ჩემი ხმა სცენაზე]',
    slugFrom: 'chemi-khma-stsenaze',
    excerpt: '[მსახიობის ისტორია: როგორ შეიქმნა სპექტაკლი, სადაც ჟესტური ენა სცენის ენაა.]',
    category: 'art',
    role: '[მსახიობი]',
    duration: 305,
  },
  {
    title: '[ქალაქი ყველასთვის]',
    slugFrom: 'kalaki-qvelastvis',
    excerpt: '[აქტივისტი ქალაქის ბარიერებს რუკაზე აღრიცხავს და მათ გამოსწორებას ითხოვს.]',
    category: 'achievements',
    role: '[აქტივისტი]',
    duration: 400,
  },
  {
    title: '[ფერებით მოყოლილი ისტორია]',
    slugFrom: 'perebit-moqolili-istoria',
    excerpt: '[მხატვრის სახელოსნო: როგორ იბადება ნახატი და რას ნიშნავს პირველი გამოფენა.]',
    category: 'art',
    role: '[მხატვარი]',
    duration: 228,
  },
  {
    title: '[დამოუკიდებლობის პატარა ნაბიჯები]',
    slugFrom: 'damoukideblobis-patara-nabijebi',
    excerpt:
      '[სტუდენტის ყოველდღიურობა: უნივერსიტეტი, საზოგადოებრივი ტრანსპორტი და საკუთარი გრაფიკი.]',
    category: 'everyday',
    role: '[სტუდენტი]',
    duration: 330,
  },
];

/**
 * @param {number} now
 * @returns {Video[]}
 */
export function createVideos(now) {
  return ENTRIES.map((entry, i) => ({
    slug: slugify(entry.slugFrom),
    title: entry.title,
    excerpt: entry.excerpt,
    category: entry.category,
    person: { name: '[სახელი გვარი]', role: entry.role },
    duration: entry.duration,
    language: 'ka',
    status: 'published',
    publishedAt: tbilisi(now, -(3 + i * 11), '12:00'),
    featured: entry.featured === true,
    youtube: { id: '[YouTube-ის id]', adId: '[YouTube-ის id: აუდიოაღწერის ვერსია]' },
  }));
}
