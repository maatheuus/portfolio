'use client';

import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react';
import { twMerge } from 'tailwind-merge';

interface LexicalContentProps {
  data: SerializedEditorState | null | undefined;
  className?: string;
}

export default function LexicalContent({ data, className }: LexicalContentProps) {
  if (!data?.root?.children?.length) return null;

  return (
    <div
      className={twMerge(
        'space-y-4 text-lg leading-relaxed text-primary-white',
        '[&_strong]:font-semibold [&_strong]:text-white',
        '[&_em]:italic',
        '[&_a]:font-semibold [&_a]:text-secondary-yellow [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:opacity-80',
        '[&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white',
        '[&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white',
        '[&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6',
        '[&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6',
        '[&_blockquote]:border-l-2 [&_blockquote]:border-secondary-yellow [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-primary-lightgrey',
        className,
      )}
    >
      <PayloadRichText data={data} />
    </div>
  );
}
