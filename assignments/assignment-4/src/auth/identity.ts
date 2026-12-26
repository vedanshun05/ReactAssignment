import type { User } from '@supabase/supabase-js';

export function identity(user: User) {
  const value: unknown = user.user_metadata?.full_name;
  const name = (typeof value === 'string' && value.trim()) || 'Campus shopper';
  const initials = name.split(/\s+/).slice(0, 2).map(part => Array.from(part)[0]).join('').toUpperCase();
  const created = Date.parse(user.created_at);
  return {
    name,
    initials,
    email: user.email || 'Email unavailable',
    joined: Number.isFinite(created) ? new Date(created).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
    }) : 'Date unavailable',
  };
}
