import { VIDEO_CATEGORIES } from '@/content/taxonomy.js';

import { excerptField, isoDays, slugField, titleField } from './common.js';

/**
 * ვიდეო (F10, B0 / B0.1): წყარო — YouTube-ის ბმული (ინახება მხოლოდ id; ფაილი საიტზე არ
 * იტვირთება); სათაური და მოკლე აღწერა რედაქტორი წერს — ბმულის ჩასმა მათ არ ავსებს და არ ცვლის,
 * YouTube-ის oEmbed / Data API არ გამოიძახება. კადრი id-იდან ითვლება (`<img>`). აუდიოაღწერა — ცალკე
 * YouTube-ვერსია ან „ვიზუალური ინფორმაცია აუდიოშიცაა“. ჟესტური ენის ვერსია არ კეთდება. სუბტიტრებისა
 * და ტრანსკრიპტის ველები ამოღებულია (2026-12-14) — ძველ მასალაში დარჩენილი `captions` / `transcript`
 * რედაქტორში არ ჩანს და შენახვისას უცვლელი რჩება.
 */
/** @type {import('./index.js').EntitySchema} */
export default {
  type: 'videos',
  sections: [
    {
      id: 'main',
      title: 'editor.sections.main',
      fields: [
        titleField(),
        slugField(),
        {
          name: 'category',
          kind: 'select',
          label: 'editor.fields.category',
          taxonomy: 'videoCategory',
          ids: VIDEO_CATEGORIES,
          required: true,
        },
        excerptField(),
        { name: 'person.name', kind: 'text', label: 'editor.fields.personName', required: true },
        { name: 'person.role', kind: 'text', label: 'editor.fields.personRole' },
        { name: 'duration', kind: 'duration', label: 'editor.fields.duration', required: true },
      ],
    },
    {
      id: 'media',
      title: 'editor.sections.video',
      fields: [
        {
          name: 'youtube.id',
          kind: 'youtube',
          label: 'editor.fields.youtube',
          hint: 'editor.hints.youtube',
          required: true,
          preview: true,
        },
        {
          name: 'youtube.adId',
          kind: 'youtube',
          label: 'editor.fields.youtubeAd',
          hint: 'editor.hints.youtubeAd',
          differentFrom: 'youtube.id',
        },
        {
          name: 'visualInAudio',
          kind: 'checkbox',
          label: 'editor.fields.visualInAudio',
          hint: 'editor.hints.visualInAudio',
        },
      ],
    },
  ],
  defaults: (now) => ({
    title: '',
    slug: '',
    excerpt: '',
    category: VIDEO_CATEGORIES[0],
    person: { name: '', role: '' },
    duration: 0,
    language: 'ka',
    status: 'draft',
    publishedAt: isoDays(now, 0),
    featured: false,
    youtube: { id: '' },
    visualInAudio: false,
  }),
  rules: ['required', 'videoSource', 'audioDescriptionMissing', 'contrast'],
};
