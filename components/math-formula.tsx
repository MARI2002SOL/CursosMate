'use client';

import dynamic from 'next/dynamic';

const InlineMath = dynamic(() => import('react-katex').then(mod => mod.InlineMath), {
  ssr: false,
  loading: () => <span className="text-primary">Math loading...</span>
});

const BlockMath = dynamic(() => import('react-katex').then(mod => mod.BlockMath), {
  ssr: false,
  loading: () => <div className="text-primary">Math loading...</div>
});

interface MathFormulaProps {
  expression: string;
  display?: boolean;
  className?: string;
}

export function MathFormula({ expression, display = false, className }: MathFormulaProps) {
  if (display) {
    return (
      <div className={`my-4 p-4 bg-card rounded-lg overflow-x-auto ${className || ''}`}>
        <BlockMath math={expression} />
      </div>
    );
  }

  return <InlineMath math={expression} />;
}
