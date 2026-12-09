import { RecordDetail } from "@/api/adapters/types/record";
import DOMPurify from "dompurify";
import { JSX, useMemo, useState } from "react";
import { stripMetaFromContents } from "../../lib";
import { Button } from "@/components/ui/button/Button";

export default function RecordDetailBody({
  record,
}: {
  record: RecordDetail;
}): JSX.Element {
  const [isExpanded, setIsExpanded] = useState(false);

  const body = useMemo(
    () => stripMetaFromContents(record.contents),
    [record.contents],
  );
  const sanitized = DOMPurify.sanitize(body);
  const shouldShowToggle = useMemo(() => body.length > 200, [body]);

  return (
    <div className="px-2 py-3 border-b border-border">
      <p
        dangerouslySetInnerHTML={{ __html: sanitized }}
        className={[
          "whitespace-pre-wrap text-sm text-foreground leading-8",
          !isExpanded && shouldShowToggle
            ? "overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:6]"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
      />
      {shouldShowToggle && (
        <Button
          onClick={() => setIsExpanded((prev) => !prev)}
          variant="link"
          tone="neutral"
          size="sm"
        >
          {isExpanded ? "접기" : "더 보기"}
        </Button>
      )}
    </div>
  );
}
