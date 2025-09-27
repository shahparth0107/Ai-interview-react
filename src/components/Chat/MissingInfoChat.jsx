import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Card, Input, Space, Tag, Typography } from 'antd';
import { isValidEmail, isValidPhone, isLikelyName } from '../../utils/validators';

const { Text } = Typography;

const FIELD_ORDER = ['name', 'email', 'phone'];
const FRIENDLY = { name: 'Name', email: 'Email', phone: 'Phone' };

const validators = {
  name: isLikelyName,
  email: isValidEmail,
  phone: isValidPhone,
};

export default function MissingInfoChat({
  initialData,    // { name, email, phone, fullText }
  onComplete,     // (finalData) => void
}) {
  // Working copy of data the user can fix
  const [data, setData] = useState({
    name: initialData?.name || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
  });

  const [messages, setMessages] = useState([]);
  const [currentFieldIdx, setCurrentFieldIdx] = useState(0);
  const [editing, setEditing] = useState(false); // if true -> show input for current field
  const [answer, setAnswer] = useState('');
  const scrollRef = useRef(null);

  const fields = FIELD_ORDER;

  const allValid = useMemo(() => {
    return fields.every((f) => data[f] && validators[f](String(data[f])));
  }, [data, fields]);

  // Scroll to bottom on new messages
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 999999, behavior: 'smooth' });
  }, [messages]);

  // Start conversation
  useEffect(() => {
    const intro = [
      { role: 'bot', text: `Hi! Let’s quickly confirm your details before we start.` },
    ];
    // If we have anything extracted, show the summary once
    const summaryLine = `What I found — Name: ${data.name || '—'}, Email: ${data.email || '—'}, Phone: ${data.phone || '—'}`;
    setMessages(data.name || data.email || data.phone
      ? [...intro, { role: 'bot', text: summaryLine }]
      : intro
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ask about the current field (confirm or request)
  useEffect(() => {
    const field = fields[currentFieldIdx];
    if (!field) return; // done
    const value = (data[field] || '').trim();

    // If value exists, ask to confirm
    if (value) {
      pushBot(`I got your ${FRIENDLY[field]} as “${value}”. Is this correct?`);
      setEditing(false);
    } else {
      // Missing → ask to provide
      pushBot(`Could you please provide your ${FRIENDLY[field]}?`);
      setEditing(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentFieldIdx]);

  const pushBot = (text) => setMessages((m) => [...m, { role: 'bot', text }]);
  const pushUser = (text) => setMessages((m) => [...m, { role: 'user', text }]);

  const currentField = fields[currentFieldIdx];
  const friendly = currentField ? FRIENDLY[currentField] : null;

  const handleConfirmCorrect = () => {
    if (!currentField) return;
    pushUser('Yes, correct ✅');
    moveNext();
  };

  const handleEditClick = () => {
    if (!currentField) return;
    pushUser('Edit ✏️');
    setEditing(true);
  };

  const validateAndCommit = (field, value) => {
    const v = String(value || '').trim();
    const ok = validators[field](v);
    if (!ok) {
      pushUser(v || '(empty)');
      pushBot(`That doesn’t look like a valid ${FRIENDLY[field]}. Please try again.`);
      return false;
    }
    // accept
    pushUser(v);
    setData((prev) => ({ ...prev, [field]: v }));
    setEditing(false);
    return true;
  };

  const handleSubmitEdit = () => {
    if (!currentField) return;
    if (validateAndCommit(currentField, answer)) {
      setAnswer('');
      moveNext();
    } else {
      setAnswer('');
    }
  };

  const moveNext = () => {
    const nextIdx = currentFieldIdx + 1;
    if (nextIdx >= fields.length) {
      // finished all fields
      if (allValidAfterLatest()) {
        pushBot('Perfect — all set. Click "Start Interview" when you’re ready.');
      } else {
        // If still invalid (e.g., user confirmed a bad value somehow), loop through invalids again
        const firstInvalidIdx = fields.findIndex((f) => !data[f] || !validators[f](String(data[f])));
        setCurrentFieldIdx(firstInvalidIdx === -1 ? 0 : firstInvalidIdx);
        return;
      }
    }
    setCurrentFieldIdx(nextIdx);
  };

  const allValidAfterLatest = () => {
    const d = data;
    return fields.every((f) => d[f] && validators[f](String(d[f])));
  };

  const handleStart = () => {
    if (!allValidAfterLatest()) {
      // find first invalid and jump there
      const firstInvalidIdx = fields.findIndex((f) => !data[f] || !validators[f](String(data[f])));
      setCurrentFieldIdx(firstInvalidIdx === -1 ? 0 : firstInvalidIdx);
      if (firstInvalidIdx !== -1) {
        pushBot(`We still need a valid ${FRIENDLY[fields[firstInvalidIdx]]}.`);
      }
      return;
    }
    onComplete?.(trimmed(data));
  };

  const trimmed = (obj) =>
    Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, String(v || '').trim()]));

  return (
    <Card
      title="Pre-Interview Check"
      extra={
        <Space wrap>
          {fields.map((f) => {
            const val = data[f];
            const ok = val && validators[f](String(val));
            return (
              <Tag key={f} color={ok ? 'green' : (val ? 'orange' : 'red')}>
                {FRIENDLY[f]}: {val ? (ok ? 'OK' : 'Check') : 'Missing'}
              </Tag>
            );
          })}
        </Space>
      }
      bodyStyle={{ padding: 0 }}
    >
      {/* Chat area */}
      <div ref={scrollRef} style={{ height: 340, overflowY: 'auto', padding: 16 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
            marginBottom: 8
          }}>
            <div style={{
              maxWidth: '80%',
              padding: '8px 12px',
              borderRadius: 12,
              background: m.role === 'user' ? '#1677ff' : '#f5f5f5',
              color: m.role === 'user' ? '#fff' : '#000',
              whiteSpace: 'pre-wrap'
            }}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Action row */}
      <div style={{ borderTop: '1px solid #eee', padding: 12 }}>
        {currentField && !editing && (data[currentField] ? (
          // Confirm or Edit for present value
          <Space>
            <Button type="primary" onClick={handleConfirmCorrect}>Yes, correct</Button>
            <Button onClick={handleEditClick}>Edit</Button>
          </Space>
        ) : null)}

        {/* Input for missing or editing */}
        {currentField && editing && (
          <Space.Compact style={{ width: '100%' }}>
            <Input
              placeholder={`Enter your ${friendly}`}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onPressEnter={handleSubmitEdit}
              autoFocus
            />
            <Button type="primary" onClick={handleSubmitEdit}>Send</Button>
          </Space.Compact>
        )}

        {/* Start button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
          <Button type="primary" disabled={!allValid} onClick={handleStart}>
            Start Interview
          </Button>
        </div>
      </div>
    </Card>
  );
}
