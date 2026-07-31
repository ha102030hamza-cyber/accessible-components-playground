import { useId, useState, type ReactNode } from "react";

interface DisclosureProps {
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({ summary, children, defaultOpen = false }: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();
  const buttonId = useId();

  return (
    <div className="disclosure">
      <h3 className="disclosure-heading">
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={contentId}
          className="disclosure-trigger"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className={`disclosure-icon${isOpen ? " is-open" : ""}`} aria-hidden="true">
            &#9656;
          </span>
          {summary}
        </button>
      </h3>
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="disclosure-content"
      >
        {children}
      </div>
    </div>
  );
}
