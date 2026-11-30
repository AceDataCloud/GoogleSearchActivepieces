import { createPiece } from '@activepieces/pieces-framework';
import { aceAuth } from './lib/auth';
import { searchGoogle } from './lib/actions/search';

export const googleSearch = createPiece({
  displayName: 'Google Search',
  description: 'Retrieve structured Google search results through Ace Data Cloud.',
  logoUrl: 'https://raw.githubusercontent.com/AceDataCloud/GoogleSearchDify/3913b3526fead4bff285dfaf11a800f610dce53d/_assets/icon.png',
  authors: ['Ace Data Cloud'],
  minimumSupportedRelease: '0.94.0',
  auth: aceAuth,
  actions: [searchGoogle],
  triggers: [],
});
