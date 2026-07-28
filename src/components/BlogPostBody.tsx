import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { BlogContentBlock } from "@/data/blog-posts";

const INLINE_LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

function renderInlineText(text: string) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  INLINE_LINK_PATTERN.lastIndex = 0;
  while ((match = INLINE_LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <Fragment key={key++}>{text.slice(lastIndex, match.index)}</Fragment>,
      );
    }
    parts.push(
      <Link
        key={key++}
        href={match[2]}
        className="text-brand-navy font-semibold underline hover:no-underline"
      >
        {match[1]}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(<Fragment key={key++}>{text.slice(lastIndex)}</Fragment>);
  }
  return parts;
}

export default function BlogPostBody({
  content,
}: {
  content: BlogContentBlock[];
}) {
  return (
    <div className="space-y-6">
      {content.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className={`text-[#475569] text-lg leading-relaxed${
                  index === 0 ? " speakable-summary" : ""
                }`}
              >
                {renderInlineText(block.text)}
              </p>
            );
          case "heading":
            return (
              <h2
                key={index}
                className="text-2xl md:text-3xl font-bold text-[#1F2937] pt-6"
              >
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul
                key={index}
                className="list-disc list-outside pl-6 space-y-2 text-[#475569] text-lg leading-relaxed"
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInlineText(item)}</li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div
                key={index}
                className="overflow-x-auto rounded-xl border border-gray-200"
              >
                <table className="w-full text-left border-collapse text-sm sm:text-base">
                  <thead>
                    <tr className="bg-gray-50">
                      {block.headers.map((header, headerIndex) => (
                        <th
                          key={headerIndex}
                          className="px-4 py-3 font-bold text-[#1F2937] border-b border-gray-200"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className={
                          rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                        }
                      >
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="px-4 py-3 text-[#475569] border-b border-gray-100"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "faq":
            return (
              <div key={index} className="space-y-4">
                {block.items.map((faq, faqIndex) => (
                  <div
                    key={faqIndex}
                    className="bg-gray-50 rounded-xl border border-gray-100 p-6"
                  >
                    <p className="font-bold text-lg text-[#1F2937] mb-2">
                      {faq.q}
                    </p>
                    <p className="text-[#475569] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
