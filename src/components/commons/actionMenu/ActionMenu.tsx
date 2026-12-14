import { MoreVertical } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/ui/button/Button";
import {
  IconButton,
  type IconButtonProps,
} from "@/components/ui/button/IconButton";

type ActionMenuItem = {
  label: string;
  onSelect: () => void;
  tone?: ButtonProps["tone"];
};

type ActionMenuProps = {
  label: string;
  items: readonly ActionMenuItem[];
  icon?: ReactNode;
  size?: IconButtonProps["size"];
};

export default function ActionMenu({
  label,
  items,
  icon = <MoreVertical aria-hidden="true" />,
  size = "xs",
}: ActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (!isOpen || event.key !== "Escape") return;
        event.stopPropagation();
        setIsOpen(false);
        event.currentTarget.querySelector("button")?.focus();
      }}
    >
      <IconButton
        aria-label={label}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        size={size}
      >
        {icon}
      </IconButton>

      {isOpen && (
        <div className="absolute right-0 top-full z-20 mt-1 flex w-max min-w-18 flex-col border bg-card shadow-lg">
          {items.map(({ label, onSelect, tone }) => (
            <Button
              key={label}
              type="button"
              variant="ghost"
              size="sm"
              tone={tone}
              className="w-full font-normal"
              onClick={() => {
                setIsOpen(false);
                containerRef.current?.querySelector("button")?.focus();
                onSelect();
              }}
            >
              {label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
