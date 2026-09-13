"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  options: (string | SelectOption)[];
  invalid?: boolean;
  ariaDescribedBy?: string;
  disabled?: boolean;
  className?: string;
}

export const CustomSelect = forwardRef<HTMLButtonElement, CustomSelectProps>(
  (
    {
      id: externalId,
      value,
      onChange,
      placeholder = "Select an option",
      options,
      invalid = false,
      ariaDescribedBy,
      disabled = false,
      className = "",
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = externalId || generatedId;
    const listboxId = `${selectId}-listbox`;

    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState<number>(-1);

    const triggerRef = useRef<HTMLButtonElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const listboxRef = useRef<HTMLUListElement>(null);
    const optionRefs = useRef<(HTMLLIElement | null)[]>([]);

    useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement);

    const normalizedOptions: SelectOption[] = options.map((opt) =>
      typeof opt === "string" ? { value: opt, label: opt } : opt
    );

    const selectedIndex = normalizedOptions.findIndex((opt) => opt.value === value);
    const selectedOption = selectedIndex >= 0 ? normalizedOptions[selectedIndex] : null;
    const displayText = selectedOption && selectedOption.value !== ""
      ? selectedOption.label
      : placeholder;
    const isPlaceholder = !selectedOption || selectedOption.value === "";

    const closeMenu = useCallback(() => {
      setIsOpen(false);
      setActiveIndex(-1);
    }, []);

    const openMenu = useCallback(() => {
      if (disabled) return;
      setIsOpen(true);
      const initialIdx = selectedIndex >= 0 ? selectedIndex : 0;
      setActiveIndex(initialIdx);
    }, [disabled, selectedIndex]);

    const selectOption = useCallback(
      (optValue: string) => {
        onChange(optValue);
        closeMenu();
        triggerRef.current?.focus();
      },
      [onChange, closeMenu]
    );

    // Handle outside clicks
    useEffect(() => {
      if (!isOpen) return;
      function handlePointerDown(e: MouseEvent | TouchEvent) {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node)
        ) {
          closeMenu();
        }
      }
      document.addEventListener("mousedown", handlePointerDown);
      document.addEventListener("touchstart", handlePointerDown);
      return () => {
        document.removeEventListener("mousedown", handlePointerDown);
        document.removeEventListener("touchstart", handlePointerDown);
      };
    }, [isOpen, closeMenu]);

    // Scroll active option into view
    useEffect(() => {
      if (isOpen && activeIndex >= 0 && optionRefs.current[activeIndex]) {
        optionRefs.current[activeIndex]?.scrollIntoView({
          block: "nearest",
        });
      }
    }, [isOpen, activeIndex]);

    function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
      if (disabled) return;

      if (!isOpen) {
        if (
          e.key === "ArrowDown" ||
          e.key === "ArrowUp" ||
          e.key === "Enter" ||
          e.key === " "
        ) {
          e.preventDefault();
          openMenu();
        }
        return;
      }

      switch (e.key) {
        case "ArrowDown": {
          e.preventDefault();
          setActiveIndex((prev) =>
            prev < normalizedOptions.length - 1 ? prev + 1 : 0
          );
          break;
        }
        case "ArrowUp": {
          e.preventDefault();
          setActiveIndex((prev) =>
            prev > 0 ? prev - 1 : normalizedOptions.length - 1
          );
          break;
        }
        case "Home": {
          e.preventDefault();
          setActiveIndex(0);
          break;
        }
        case "End": {
          e.preventDefault();
          setActiveIndex(normalizedOptions.length - 1);
          break;
        }
        case "Enter":
        case " ": {
          e.preventDefault();
          if (activeIndex >= 0 && activeIndex < normalizedOptions.length) {
            selectOption(normalizedOptions[activeIndex].value);
          }
          break;
        }
        case "Escape": {
          e.preventDefault();
          closeMenu();
          triggerRef.current?.focus();
          break;
        }
        case "Tab": {
          closeMenu();
          break;
        }
        default:
          break;
      }
    }

    return (
      <div
        ref={containerRef}
        className={`custom-select-wrap ${isOpen ? "is-open" : ""} ${className}`}
      >
        <button
          ref={triggerRef}
          type="button"
          id={selectId}
          disabled={disabled}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-invalid={invalid ? "true" : undefined}
          aria-describedby={ariaDescribedBy}
          aria-activedescendant={
            isOpen && activeIndex >= 0 ? `${selectId}-opt-${activeIndex}` : undefined
          }
          className={`custom-select-trigger ${invalid ? "invalid" : ""} ${isOpen ? "open" : ""}`}
          onClick={() => (isOpen ? closeMenu() : openMenu())}
          onKeyDown={handleKeyDown}
        >
          <span className={`custom-select-label ${isPlaceholder ? "placeholder" : ""}`}>
            {displayText}
          </span>
          <ChevronDown
            className={`custom-select-chevron ${isOpen ? "rotate" : ""}`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <ul
            ref={listboxRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={selectId}
            className="custom-select-panel"
            tabIndex={-1}
          >
            {normalizedOptions.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isActive = idx === activeIndex;

              return (
                <li
                  key={opt.value || `empty-${idx}`}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  id={`${selectId}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  className={`custom-select-option ${isSelected ? "selected" : ""} ${isActive ? "active" : ""}`}
                  onClick={() => selectOption(opt.value)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <span className="option-label">{opt.label}</span>
                  {isSelected && <Check className="custom-select-check" aria-hidden="true" />}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }
);

CustomSelect.displayName = "CustomSelect";
