import { createAction, Property } from '@activepieces/pieces-framework';
import { aceAuth } from '../auth';
import { post, record } from '../client';

const TYPES = [
  { label: 'Web', value: 'search' },
  { label: 'Images', value: 'images' },
  { label: 'News', value: 'news' },
  { label: 'Maps', value: 'maps' },
  { label: 'Places', value: 'places' },
  { label: 'Videos', value: 'videos' },
];
const RANGES = [
  { label: 'Past hour', value: 'h' },
  { label: 'Past day', value: 'd' },
  { label: 'Past week', value: 'w' },
  { label: 'Past month', value: 'm' },
  { label: 'Past year', value: 'y' },
];
const IMAGE_SIZES = ['large', 'medium', 'icon', '2mp', '4mp', '6mp', '8mp', '10mp', '12mp', '15mp', '20mp', '40mp', '70mp'];

function pageValue(value: number, label: string): number {
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    throw new Error(label + ' must be a whole number between 1 and 100.');
  }
  return value;
}

export const searchGoogle = createAction({
  name: 'search_google',
  displayName: 'Search Google',
  description: 'Search for web pages, images, news, maps, places or videos and return structured results.',
  auth: aceAuth,
  props: {
    query: Property.LongText({ displayName: 'Query', required: true }),
    type: Property.StaticDropdown({
      displayName: 'Result type',
      required: false,
      options: { options: TYPES },
    }),
    number: Property.Number({
      displayName: 'Results per page', description: 'A whole number from 1 to 100. Defaults to 10.', required: false,
    }),
    page: Property.Number({
      displayName: 'Page', description: 'A whole number from 1 to 100. Defaults to 1.', required: false,
    }),
    country: Property.ShortText({
      displayName: 'Country', description: 'Country code such as US or GB.', required: false,
    }),
    language: Property.ShortText({
      displayName: 'Language', description: 'Language code such as en or zh-cn.', required: false,
    }),
    range: Property.StaticDropdown({
      displayName: 'Time range',
      required: false,
      options: { options: RANGES },
    }),
    imageSize: Property.StaticDropdown({
      displayName: 'Image size',
      description: 'Available for the Images result type.',
      required: false,
      options: { options: IMAGE_SIZES.map((size) => ({ label: size, value: size })) },
    }),
  },
  async run({ auth, propsValue }) {
    const query = propsValue.query?.trim();
    const type = propsValue.type ?? 'search';
    const country = propsValue.country?.trim();
    const language = propsValue.language?.trim();
    const { range, imageSize } = propsValue;
    if (!query || query.length > 2048) throw new Error('Enter a query of up to 2048 characters.');
    if (!TYPES.some((option) => option.value === type)) throw new Error('Choose a supported result type.');
    if ((country?.length ?? 0) > 32 || (language?.length ?? 0) > 32) {
      throw new Error('Country and language must each be at most 32 characters.');
    }
    if (range && !RANGES.some((option) => option.value === range)) throw new Error('Choose a supported time range.');
    if (imageSize && (type !== 'images' || !IMAGE_SIZES.includes(imageSize))) {
      throw new Error('Choose a supported image size for the Images result type.');
    }
    const result = await post(auth.secret_text, '/serp/google', {
      query,
      type,
      number: pageValue(propsValue.number ?? 10, 'Results per page'),
      page: pageValue(propsValue.page ?? 1, 'Page'),
      ...(country ? { country } : {}),
      ...(language ? { language } : {}),
      ...(range ? { range } : {}),
      ...(imageSize ? { image_size: imageSize } : {}),
    });
    const data = record(result);
    if (data !== result || data.success === false || data.error) {
      throw new Error('Ace Data Cloud did not return valid search results.');
    }
    return data;
  },
});
