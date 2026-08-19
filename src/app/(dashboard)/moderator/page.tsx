'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ModeratorPage() {
  const router = useRouter();
  
  useEffect(() => {
    router.push('/moderator/reports');
  }, [router]);

  return null;
}
