import { createTtsMiddleware } from '../server/ttsHandler.js';

const middleware = createTtsMiddleware((key) => process.env[key]);

export default function handler(req, res) {
  req.url = '/api/chat';
  return middleware(req, res);
}
