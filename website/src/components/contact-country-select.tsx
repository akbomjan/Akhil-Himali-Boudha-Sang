"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { COUNTRIES, getCountry, type Country } from "@/lib/countries";

type ContactCountrySelectProps = {
  id: string;
  value: string;
  onChange: (countryCode: string) => void;
  error?: string;
};

function normalizeSearchValue(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function ContactCountrySelect({
  id,
  value,
  onChange,
  error,
}: ContactCountrySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const searchId = `${id}-search`;
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const errorId = `${id}-error`;

  const selectedCountry = getCountry(value);

  const filteredCountries = useMemo(() => {
    const normalizedQuery = normalizeSearchValue(query);

    if (!normalizedQuery) {
      return COUNTRIES;
    }

    return COUNTRIES.filter((country) =>
      normalizeSearchValue(`${country.name} ${country.code} +${country.dialCode}`).includes(
        normalizedQuery,
      ),
    );
  }, [query]);

  const activeCountry = filteredCountries[activeIndex];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
        setQuery("");
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      searchRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !activeCountry) {
      return;
    }

    document
      .getElementById(`${listboxId}-option-${activeCountry.code}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeCountry, isOpen, listboxId]);

  function openList() {
    const selectedIndex = COUNTRIES.findIndex((country) => country.code === value);
    setQuery("");
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  }

  function closeList(restoreFocus = false) {
    setIsOpen(false);
    setQuery("");

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  function selectCountry(country: Country) {
    onChange(country.code);
    closeList(true);
  }

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        filteredCountries.length > 0 ? (index + 1) % filteredCountries.length : 0,
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        filteredCountries.length > 0
          ? (index - 1 + filteredCountries.length) % filteredCountries.length
          : 0,
      );
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();

      if (activeCountry) {
        selectCountry(activeCountry);
      }

      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeList(true);
      return;
    }

    if (event.key === "Tab") {
      closeList();
    }
  }

  return (
    <div className="contact-field">
      <label id={labelId} htmlFor={id} className="contact-label">
        Country
      </label>
      <input type="hidden" name="country" value={value} />

      <div className="contact-country-control" ref={rootRef}>
        <button
          type="button"
          id={id}
          ref={triggerRef}
          className="contact-select-trigger"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={isOpen ? listboxId : undefined}
          aria-labelledby={`${labelId} ${valueId}`}
          data-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : undefined}
          onClick={() => (isOpen ? closeList() : openList())}
        >
          <span
            className={`fi fi-${selectedCountry.code.toLowerCase()} contact-flag`}
            aria-hidden="true"
          />
          <span id={valueId} className="contact-country-value">
            {selectedCountry.name}
          </span>
          <ChevronDown className="contact-chevron" size={18} aria-hidden="true" />
        </button>

        {isOpen ? (
          <div className="contact-country-popover">
            <div className="contact-country-search">
              <Search size={17} aria-hidden="true" />
              <input
                id={searchId}
                ref={searchRef}
                type="text"
                role="combobox"
                aria-label="Search countries"
                aria-expanded="true"
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={
                  activeCountry ? `${listboxId}-option-${activeCountry.code}` : undefined
                }
                placeholder="Search countries..."
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleSearchKeyDown}
              />
            </div>

            <ul id={listboxId} role="listbox" aria-label="Countries" className="contact-country-list">
              {filteredCountries.map((country, index) => {
                const isSelected = country.code === value;
                const isActive = index === activeIndex;

                return (
                  <li
                    key={country.code}
                    id={`${listboxId}-option-${country.code}`}
                    role="option"
                    aria-selected={isSelected}
                    className={`contact-country-option${isActive ? " is-active" : ""}${
                      isSelected ? " is-selected" : ""
                    }`}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectCountry(country)}
                  >
                    <span
                      className={`fi fi-${country.code.toLowerCase()} contact-flag`}
                      aria-hidden="true"
                    />
                    <span className="contact-country-option-name">{country.name}</span>
                    <span className="contact-country-option-code">+{country.dialCode}</span>
                    {isSelected ? (
                      <Check size={16} aria-hidden="true" className="contact-country-check" />
                    ) : null}
                  </li>
                );
              })}
            </ul>

            {filteredCountries.length === 0 ? (
              <p className="contact-country-empty" role="status">
                No countries found. Try another spelling.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {error ? (
        <p id={errorId} className="contact-field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
