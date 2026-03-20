"use client";

interface Props {
  proposal: string;
  warning?: string;
  onReset: () => void;
  onCopy: () => void;
  copied: boolean;
}

function parseProposal(raw: string) {
  const sections: { heading: string; content: string }[] = [];
  const lines = raw.split("\n");
  let current: { heading: string; content: string } | null = null;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (current) sections.push(current);
      current = { heading: line.replace("## ", "").trim(), content: "" };
    } else {
      if (current) {
        current.content += line + "\n";
      }
    }
  }
  if (current) sections.push(current);
  return sections;
}

function renderContent(content: string) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key} className="mb-4 space-y-1">
          {listItems.map((item, i) => (
            <li key={i} className="flex gap-3 text-ash/80 text-sm leading-relaxed">
              <span className="text-accent mt-0.5 shrink-0">–</span>
              <span dangerouslySetInnerHTML={{ __html: boldify(item) }} />
            </li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList(`list-${idx}`);
      return;
    }
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      listItems.push(trimmed.slice(2));
    } else {
      flushList(`list-${idx}`);
      elements.push(
        <p
          key={idx}
          className="text-ash/80 text-sm leading-relaxed mb-3"
          dangerouslySetInnerHTML={{ __html: boldify(trimmed) }}
        />
      );
    }
  });
  flushList("list-final");
  return elements;
}

function boldify(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "<strong class='text-ash font-medium'>$1</strong>");
}

export default function ProposalOutput({ proposal, warning, onReset, onCopy, copied }: Props) {
  const sections = parseProposal(proposal);

  return (
    <div className="animate-fade-in">
      {warning && (
        <div className="mb-6 px-4 py-3 bg-amber-500/10 border border-amber-500/20 rounded-sm text-amber-400/80 text-xs">
          ⚠ {warning}
        </div>
      )}

      {/* Action bar */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
        <div>
          <h2 className="font-display text-2xl text-ash font-light">Your Proposal</h2>
          <p className="text-ash/40 text-xs mt-1">Ready to copy and send</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onCopy}
            className="text-xs px-4 py-2 border border-white/10 text-ash/60 hover:text-ash hover:border-white/20 transition-all rounded-sm"
          >
            {copied ? "✓ Copied!" : "Copy Text"}
          </button>
          <button
            onClick={onReset}
            className="text-xs px-4 py-2 bg-accent text-ink font-medium rounded-sm hover:bg-accent/90 transition-colors"
          >
            New Proposal
          </button>
        </div>
      </div>

      {/* Proposal sections */}
      <div className="space-y-8">
        {sections.map((section, idx) => (
          <div key={idx} className="group">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-accent/40 text-xs font-mono">{String(idx + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-lg text-ash font-light tracking-wide">
                {section.heading}
              </h3>
            </div>
            <div className="pl-8 border-l border-white/5">
              {renderContent(section.content)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
