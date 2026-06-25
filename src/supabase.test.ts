import { describe, it, expect } from 'vitest';
import { createBrowserClient } from '@supabase/ssr';

describe('Supabase Mock', () => {
  it('should return a mocked browser client', async () => {
    const supabase = createBrowserClient('url', 'key');
    const { data } = await supabase.auth.getUser();
    expect(data.user.id).toBe('test-user-id');
  });

  it('should mock database queries', async () => {
    const supabase = createBrowserClient('url', 'key');
    const { data } = await supabase.from('users').select().eq('id', '1').single();
    expect(data.id).toBe('test-row');
  });
});
