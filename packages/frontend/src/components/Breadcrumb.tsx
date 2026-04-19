import React from "react";
import { T } from "../theme";

interface BreadcrumbSegment {
  label: string;
  onClick?: () => void;
}

export default function Breadcrumb({
  segments,
}: {
  segments: BreadcrumbSegment[];
}) {
  return (
    <div
      style={{
        fontFamily: T.fontSerif,
        fontSize: 13,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        marginBottom: 24,
      }}
    >
      {segments.map((seg, i) => {
        const isLast = i === segments.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 && (
              <span style={{ color: T.inkMuted, margin: "0 6px" }}>
                {"\u00B7"}
              </span>
            )}
            <span
              onClick={seg.onClick}
              style={{
                color: isLast ? T.inkMuted : T.accentDark,
                cursor: isLast ? "default" : "pointer",
              }}
              onMouseEnter={(e) => {
                if (!isLast)
                  (e.target as HTMLElement).style.textDecoration = "underline";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.textDecoration = "none";
              }}
            >
              {seg.label}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
}
