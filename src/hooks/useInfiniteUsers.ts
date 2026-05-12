import { useMemo, useState } from 'react';
import { User } from '@/src/types/user';

const BATCH = 8;

export function useInfiniteUsers(users: User[]) {
  const [count, setCount] = useState(16);

  const visibleUsers = useMemo(() => users.slice(0, count), [users, count]);
  const hasMore = count < users.length;

  const loadMore = () => {
    if (!hasMore) {
      return;
    }
    setCount((prev) => prev + BATCH);
  };

  return { visibleUsers, hasMore, loadMore };
}
