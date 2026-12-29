import { RubySegment } from '../types/minna';

interface RubyTextProps {
  segments: RubySegment[];
  showFurigana?: boolean;
  className?: string;
}

export function RubyText({ segments, showFurigana = true, className = '' }: RubyTextProps) {
  return (
    <span className={`${showFurigana ? '' : 'furigana-hidden'} ${className}`}>
      {segments.map((seg, i) =>
        seg.reading ? (
          <ruby key={`${seg.text}-${i}`} className="mr-[0.02em]">
            {seg.text}
            <rt>{seg.reading}</rt>
          </ruby>
        ) : (
          <span key={`${seg.text}-${i}`}>{seg.text}</span>
        )
      )}
    </span>
  );
}
