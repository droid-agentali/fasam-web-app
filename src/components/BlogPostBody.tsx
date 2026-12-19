import Link from "next/link";
import Image from "next/image";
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
    <div className="space-y-8">
      {content.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className={`text-gray-300 text-lg leading-relaxed${index === 0 ? " speakable-summary" : ""
                  }`}
              >
                {renderInlineText(block.text)}
              </p>
            );
          case "heading":
            return (
              <h2
                key={index}
                className="text-2xl md:text-3xl font-extrabold text-brand-navy pt-8 border-t border-white/10"
              >
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul key={index} className="space-y-3.5 my-6">
                {block.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex items-start gap-3.5 text-white text-base sm:text-lg leading-relaxed bg-[#4B5460] p-4 rounded-xl border-2 border-brand-navy shadow-xs"
                  >
                    <span className="w-6 h-6 rounded-full bg-brand-navy text-white flex items-center justify-center shrink-0 font-extrabold text-xs mt-0.5 shadow-sm">
                      ✓
                    </span>
                    <span className="flex-1 font-medium">{renderInlineText(item)}</span>
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-white/10 shadow-md my-8"
              >
                <table className="w-full text-left border-collapse text-sm sm:text-base">
                  <thead>
                    <tr className="bg-brand-navy text-white">
                      {block.headers.map((header, headerIndex) => (
                        <th
                          key={headerIndex}
                          className="px-5 py-4 font-bold tracking-wide"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {block.rows.map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className={
                          rowIndex % 2 === 0 ? "bg-[#111111]" : "bg-black"
                        }
                      >
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="px-5 py-4 text-gray-300 font-medium"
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
              <div key={index} className="space-y-4 my-8">
                {block.items.map((faq, faqIndex) => (
                  <div
                    key={faqIndex}
                    className="bg-[#4B5460] rounded-2xl border-2 border-brand-navy p-6 shadow-sm hover:shadow-md transition-all"
                  >
                    <p className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                      <span className="text-brand-navy">Q:</span> {faq.q}
                    </p>
                    <p className="text-gray-300 leading-relaxed text-base sm:text-lg pl-6 border-l-2 border-brand-navy/30">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            );
          case "image":
            return (
              <figure key={index} className="my-10">
                <div className="relative w-full h-[300px] sm:h-[450px] rounded-3xl overflow-hidden border border-slate-200 shadow-md">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 800px, 896px"
                    className="object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-3 text-center text-sm font-semibold text-gray-300 italic">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
