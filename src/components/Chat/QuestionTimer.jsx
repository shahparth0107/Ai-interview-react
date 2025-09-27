import React, { useEffect, useRef, useState } from 'react';
import { Progress, Tooltip } from 'antd';

export default function QuestionTimer({ seconds, running, onExpire }) {
  const [left, setLeft] = useState(seconds);
  const ref = useRef(null);

  useEffect(() => {
    setLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (!running) return;
    ref.current = setInterval(() => {
      setLeft(prev => {
        if (prev <= 1) {
          clearInterval(ref.current);
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(ref.current);
  }, [running, onExpire]);

  const percent = Math.max(0, Math.round((left / seconds) * 100));

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Tooltip title={`${left}s left`}>
        <Progress type="circle" percent={percent} size={64} />
      </Tooltip>
      <div style={{ fontWeight: 600 }}>{left}s</div>
    </div>
  );
}
