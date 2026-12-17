import { ArrowUpRight } from 'lucide-react';
import { SocialAccount } from '../data/companyProfile';

function PlatformIcon({ platform }: { platform: SocialAccount['platform'] }) {
  if (platform === 'Facebook') {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3H13.5V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
      </svg>
    );
  }

  if (platform === 'Instagram') {
    return (
      <svg
        className="h-4 w-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (platform === 'Threads') {
    return (
      <svg
        className="h-4 w-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19.2 10.7C18.7 6.3 15.8 4 12.1 4 7.7 4 4.5 7.4 4.5 12s3.2 8 7.7 8c3.2 0 5.8-1.5 6.9-4.1" />
        <path d="M15.4 11.7c-.2-2.2-1.5-3.4-3.4-3.4-1.8 0-3.2 1.2-3.2 3.1 0 1.8 1.3 3 3.2 3 1.7 0 2.9-.9 3.3-2.5.4-1.5.2-3.4.2-4.2 0 2.9 1.6 4.7 3.7 4.7" />
      </svg>
    );
  }

  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.6 7.5a5.2 5.2 0 0 1-3.3-1.2 5.1 5.1 0 0 1-1.6-2.8V3h-3.1v12.4a2.9 2.9 0 1 1-2-2.8V9.4a6 6 0 1 0 5.1 5.9V8.9a8.2 8.2 0 0 0 4.9 1.6V7.5z" />
    </svg>
  );
}

interface SocialButtonsProps {
  accounts: SocialAccount[];
}

export function SocialButtons({ accounts }: SocialButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {accounts.map((account) => {
        if (!account.url) return null;
        return (
          <a
            key={`${account.platform}-${account.handle}`}
            href={account.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Layari ${account.platform} ${account.handle}`}
            className="inline-flex items-center gap-2 rounded-md border border-[#1A1718]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#1A1718] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#8E0B56] hover:bg-[#8E0B56] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E0B56] print:border-[#1A1718]/20"
          >
            <PlatformIcon platform={account.platform} />
            <span>
              {account.platform} · {account.handle}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60 print:hidden" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
