import { GuestbookEntry } from '../types';

const API_BASE = '/api';

type MessagesResponse = { messages: GuestbookEntry[] };

const getJson = async <T>(res: Response): Promise<T> => {
  if (!res.ok) {
    try {
      const data = await res.json();
      throw new Error(data?.error || '请求失败');
    } catch (err) {
      if (err instanceof Error) throw err;
      throw new Error('请求失败');
    }
  }
  return res.json() as Promise<T>;
};

export const getMessages = async (): Promise<GuestbookEntry[]> => {
  const res = await fetch(`${API_BASE}/messages`);
  const data = await getJson<MessagesResponse>(res);
  return data.messages ?? [];
};

export const saveMessage = async (message: string, name?: string): Promise<GuestbookEntry[]> => {
  const res = await fetch(`${API_BASE}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message, name }),
  });

  const data = await getJson<MessagesResponse>(res);
  return data.messages ?? [];
};
