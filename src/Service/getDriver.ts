import { useEffect, useState, useCallback, useRef } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setUsers } from '../Redux/Slices/userSlice';

type User = {
  name: {
    first: string;
    last: string;
  };
  email: string;
  picture: {
    thumbnail: string;
  };
};

export const useUsers = (count: number = 10, country: string = 'IN') => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const Dispatch = useDispatch();

  const lastFetchKey = useRef<string | null>(null);

  const fetchUsers = useCallback(
    async (force = false) => {
      const key = `${count}-${country}`;

      if (!force && lastFetchKey.current === key) {
        return;
      }

      lastFetchKey.current = key;

      setLoading(true);
      setError(null);

      try {
        const res = await axios.get(
          `https://randomuser.me/api/?results=${count}&nat=${country}`
        );

        Dispatch(setUsers(res.data.results));
      } catch (err: any) {
        setError(err?.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    },
    [count, country]
  );

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    loading,
    error,
    refetch: () => fetchUsers(true),
  };
};