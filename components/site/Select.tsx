"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

/** Styled single-choice dropdown (listbox pattern): click, arrow keys, Enter/Space, Escape, type-ahead. */
export default function Select({
  label,
  value,
  options,
  placeholder,
  onChange,
  required,
}: {
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    list.current
      ?.querySelector<HTMLElement>(`[data-i="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const show = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };

  const pick = (i: number) => {
    onChange(options[i]);
    setOpen(false);
    btn.current?.focus({ preventScroll: true });
  };

  const onKey = (e: KeyboardEvent) => {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "ArrowDown") setActive((a) => Math.min(last, a + 1));
    else if (e.key === "ArrowUp") setActive((a) => Math.max(0, a - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter" || e.key === " ") pick(active);
    else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
      if (e.key === "Tab") return;
    } else if (e.key.length === 1) {
      const now = Date.now();
      typed.current.text =
        (now - typed.current.at < 600 ? typed.current.text : "") + e.key.toLowerCase();
      typed.current.at = now;
      const hit = options.findIndex((o) => o.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) setActive(hit);
      return;
    } else return;
    e.preventDefault();
  };

  return (
    <div className={`select${open ? " is-open" : ""}`} ref={root}>
      <span className="field__label" id={`${id}-label`}>
        {label}
      </span>
      <button
        ref={btn}
        type="button"
        className={`select__button${value ? "" : " is-empty"}`}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-o${active}` : undefined}
        aria-required={required}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
      >
        <span id={`${id}-value`}>{value || placeholder}</span>
        <ChevronDown size={18} aria-hidden="true" className="select__chevron" />
      </button>
      <ul
        ref={list}
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        className="select__list"
        data-lenis-prevent
        hidden={!open}
      >
        {options.map((o, i) => (
          <li
            key={o}
            id={`${id}-o${i}`}
            data-i={i}
            role="option"
            aria-selected={o === value}
            className={`select__option${i === active ? " is-active" : ""}`}
            onPointerEnter={() => setActive(i)}
            onClick={() => pick(i)}
          >
            <span>{o}</span>
            {o === value && <Check size={16} strokeWidth={2.4} aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
