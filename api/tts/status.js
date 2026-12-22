import { createTtsMiddleware } from '../../server/ttsHandler.js';

const middleware = createTtsMiddleware((key) => process.env[key]);

export default function handler(req, res) {
  req.url = '/api/tts/status';
  return middleware(req, res);
}
