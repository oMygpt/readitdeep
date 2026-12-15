import { ExternalLink, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Paper } from '../lib/api';

export default function PaperSourceLinks({ paper }: { paper: Paper }) {
    const { t } = useTranslation();
    const links = paper.access_links?.filter(link => /^https:\/\//i.test(link.url));
    if (!links?.length) return null;

    return (
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {links.map(link => {
                const search = link.kind === 'search';
                const Icon = search ? Search : ExternalLink;
                return (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                        onClick={event => event.stopPropagation()}
                        className="inline-flex max-w-full items-center gap-1 py-1 text-primary hover:underline focus-visible:underline">
                        <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        <span className="break-all">{t(search ? 'open.searchTitle' : 'open.viewSource')} · {link.label}</span>
                    </a>
                );
            })}
        </div>
    );
}
