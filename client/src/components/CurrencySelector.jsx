import React, { useState, useRef, useEffect } from 'react';
import { currencies } from '../constants/currencies';

export default function CurrencySelector({ value, onChange, label }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const containerRef = useRef();
  const inputRef = useRef();

  const filtered = currencies.filter(c =>
    c.code.toLowerCase().includes(filter.toLowerCase()) ||
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  useEffect(() => {
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleKey = (e) => {
    if (!open) return;
    if (e.key === 'ArrowDown') {
      setHighlighted(i => (i + 1) % filtered.length);
      e.preventDefault();
    }
    if (e.key === 'ArrowUp') {
      setHighlighted(i => (i - 1 + filtered.length) % filtered.length);
      e.preventDefault();
    }
    if (e.key === 'Enter') {
      const sel = filtered[highlighted];
      if (sel) {
        onChange(sel.code);
        setOpen(false);
      }
    }
    if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className="relative" ref={containerRef} onKeyDown={handleKey}>
      {label && <label className="block text-sm text-secondary mb-1">{label}</label>}
      <button
        type="button"
        className="w-full text-left px-4 py-2 bg-transparent border border-secondary rounded flex justify-between items-center"
        onClick={() => setOpen(o => !o)}
      >
        <span>{currencies.find(c => c.code === value)?.flag} {value}</span>
        <span>▼</span>
      </button>
      {open && (
        <div className="absolute z-10 mt-1 w-full bg-card backdrop-blur rounded shadow-lg max-h-60 overflow-auto">
          <input
            ref={inputRef}
            type="text"
            value={filter}
            onChange={e => { setFilter(e.target.value); setHighlighted(0); }}
            className="w-full px-3 py-2 bg-transparent border-b border-secondary focus:outline-none"
            placeholder="Search..."
          />
          {filtered.map((c, idx) => (
            <div
              key={c.code}
              className={`px-4 py-2 cursor-pointer flex justify-between ${idx === highlighted ? 'bg-secondary bg-opacity-25' : ''}`}
              onMouseEnter={() => setHighlighted(idx)}
              onClick={() => { onChange(c.code); setOpen(false); }}
            >
              <span>{c.flag} {c.code}</span>
              <span className="text-sm text-secondary">{c.name}</span>
            </div>
          ))}
          {filtered.length === 0 && <div className="px-4 py-2 text-secondary">No results</div>}
        </div>
      )}
    </div>
  );
}
