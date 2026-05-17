// @ts-nocheck
import axios from 'axios';

export const api = axios.create({
  baseURL: typeof window !== 'undefined' ? '/api' : 'front-end-api-project-9y3m.vercel.app', // Uses Next.js API routes on Vercel automatically
  headers: {
    'Content-Type': 'application/json',
  },
});
