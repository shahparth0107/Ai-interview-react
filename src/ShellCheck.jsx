// src/ShellCheck.jsx
import { useState } from 'react';
export default function ShellCheck() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n+1)}>count {n}</button>;
}

