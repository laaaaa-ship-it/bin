import { Mail, FilterFn } from '../types/types';

export function filterMails(mails: Mail[], filterFn: FilterFn): Mail[] {
  if (!Array.isArray(mails)) {
    throw new Error('Input must be an array');
  }

  if (typeof filterFn !== 'function') {
    throw new Error('Filter must be a function');
  }

  return mails.filter(filterFn);
}
