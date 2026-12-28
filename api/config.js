import { authConfigured } from '../lib/auth.js';

export default function handler(_request, response) {
  response.setHeader('Cache-Control', 'no-store');
  response.status(200).json({
    authConfigured: authConfigured()
  });
}
