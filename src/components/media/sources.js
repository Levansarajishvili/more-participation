import { isYouTubeId, youtubePoster } from '@/content/youtube.js';

import NativeMedia from './NativeMedia.jsx';
import YouTubeMedia from './YouTubeMedia.jsx';

/** @typedef {import('@/content/model.js').Video} Video */
/** @typedef {import('@/content/model.js').Image} Image */

/**
 * F7-ის native ფლეიერის ველები (`/__kit`, ტესტები). კონტენტის მოდელში F10-დან აღარ არის — B0:
 * ვიდეოს წყარო YouTube-ია, ჟესტური ენის ვერსია არ კეთდება.
 * @typedef {object} VideoSource
 * @property {string | null} src
 * @property {string} type
 *
 * @typedef {object} SignLanguageTrack
 * @property {string | null} src
 * @property {string} label
 *
 * @typedef {Omit<Video, 'youtube'> & {
 *   poster: Image,
 *   sources: VideoSource[],
 *   audioDescription: import('@/content/model.js').AudioTrack | null,
 *   signLanguage: SignLanguageTrack | null,
 * }} NativeVideo
 */

/**
 * რა შეუძლია ამ ვიდეოს ფლეიერში. `sign: null` — წყაროს ჟესტური ენა საერთოდ არ აქვს (ჩიპი არ
 * იხატება); `false` — მზადდება (ჩიპი `aria-disabled` + მიზეზი).
 * @typedef {object} SourceFeatures
 * @property {boolean | null} sign
 * @property {boolean} audioDescription
 * @property {'missing' | 'inAudio'} adReason   რატომ არ არის აუდიოაღწერა
 */

/**
 * ვიდეოს წყაროს adapter: ფლეიერი პლატფორმას მხოლოდ ამ ობიექტით იცნობს.
 * - `canPlay(video)` — ფაილი / id არსებობს; false → ჩანაცვლების ჩარჩო, ჩართვა `aria-disabled` + მიზეზი;
 * - `Media` — მედიას ხატავს და `onController`-ით `PlaybackController`-ს აბრუნებს;
 * - `facade` — true: `Media` მხოლოდ „ვიდეოს ჩართვა“-ზე დაჭერის შემდეგ ჩაიხატება (გარე სკრიპტი
 *   და iframe დაჭერამდე არ იტვირთება);
 * - `poster(video)` — კადრი ჩანაცვლებისა და facade-ისთვის;
 * - `features(video)` — ჟესტური ენა / აუდიოაღწერა (სუბტიტრების ფუნქცია ამოღებულია).
 *
 * @typedef {object} VideoSourceAdapter
 * @property {string} id
 * @property {(video: any) => boolean} canPlay
 * @property {import('react').ComponentType<any>} Media
 * @property {boolean} [facade]
 * @property {(video: any) => Image & { fallbackSrc?: string | null }} [poster]
 * @property {(video: any) => SourceFeatures} [features]
 * @property {(video: any) => string} [pendingText]  i18n-ის გასაღები `canPlay = false`-ზე
 */

/** @type {VideoSourceAdapter} */
export const nativeSource = Object.freeze({
  id: 'native',
  canPlay: (/** @type {NativeVideo} */ video) =>
    (video.sources ?? []).some((source) => Boolean(source.src)),
  Media: NativeMedia,
  facade: false,
  poster: (/** @type {NativeVideo} */ video) => video.poster,
  features: (/** @type {NativeVideo} */ video) => ({
    sign: Boolean(video.signLanguage?.src),
    audioDescription: Boolean(video.audioDescription?.src),
    adReason: /** @type {const} */ ('missing'),
  }),
  pendingText: () => 'player.pendingText',
});

/**
 * F10: YouTube — facade (კადრი + „ვიდეოს ჩართვა“), შემდეგ IFrame API + youtube-nocookie.com,
 * მართვა ჩვენი (`controls=0`), აუდიოაღწერა — ცალკე ვერსია (`adId`).
 * @type {VideoSourceAdapter}
 */
export const youtubeSource = Object.freeze({
  id: 'youtube',
  canPlay: (/** @type {Video} */ video) => isYouTubeId(video.youtube?.id),
  Media: YouTubeMedia,
  facade: true,
  poster: (/** @type {Video} */ video) => youtubePoster(video.youtube?.id),
  features: (/** @type {Video} */ video) => {
    const adId = video.youtube?.adId;
    return {
      sign: null,
      audioDescription: isYouTubeId(adId) && adId !== video.youtube?.id,
      adReason: video.visualInAudio ? 'inAudio' : 'missing',
    };
  },
  pendingText: () => 'player.pendingLink',
});

/**
 * კონტენტის ვიდეო (`youtube` ველით) — YouTube-adapter; F7-ის native ობიექტი (`sources`) —
 * native (`/__kit`, ტესტები).
 * @param {Video | NativeVideo} [video]
 * @returns {VideoSourceAdapter}
 */
export function resolveSource(video) {
  if (video && 'sources' in video && !('youtube' in video)) return nativeSource;
  return youtubeSource;
}

/**
 * adapter-ის აღწერა ნაგულისხმევებით (ტესტის ყალბი წყარო შეიძლება მხოლოდ `canPlay` / `Media`-ს იძლეოდეს).
 * @param {VideoSourceAdapter} adapter
 * @param {any} video
 */
export function describeSource(adapter, video) {
  const features = (adapter.features ?? nativeSource.features)?.(video);
  return {
    facade: Boolean(adapter.facade),
    poster: (adapter.poster ?? nativeSource.poster)?.(video) ?? null,
    features: /** @type {SourceFeatures} */ (features),
    pendingText: (adapter.pendingText ?? nativeSource.pendingText)?.(video) ?? 'player.pendingText',
  };
}
