import OpenAI from 'openai';
import { OPENAI_KEY } from './constants';

const client = new OpenAI({
  apiKey: OPENAI_KEY || "not-configured",
  dangerouslyAllowBrowser: true
});
export default client;