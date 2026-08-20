import { useState, useEffect } from 'react';

/**
 * Hook to return live formatted time in Addis Ababa (East Africa Time, UTC+3)
 */
export function useAddisTime() {
  const [timeString, setTimeString] = useState('');
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const options = {
          timeZone: 'Africa/Addis_Ababa',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        };
        const formatter = new Intl.DateTimeFormat('en-US', options);
        setTimeString(formatter.format(now));

        // Get hour for greeting
        const hourOptions = { timeZone: 'Africa/Addis_Ababa', hour: 'numeric', hour12: false };
        const hour = parseInt(new Intl.DateTimeFormat('en-US', hourOptions).format(now), 10);
        if (hour >= 5 && hour < 12) {
          setGreeting('Good Morning');
        } else if (hour >= 12 && hour < 17) {
          setGreeting('Good Afternoon');
        } else {
          setGreeting('Good Evening');
        }
      } catch {
        setTimeString('Addis Ababa EAT');
        setGreeting('Welcome');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 10000); // 10s interval is performant and accurate for minutes
    return () => clearInterval(interval);
  }, []);

  return { timeString, greeting };
}
