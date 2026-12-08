import Image from 'next/image';
import Marquee from './Marquee';
import type { CommunityEvent } from '@/lib/content';

// Link-urile din descriere devin clickabile; restul textului ramane neschimbat.
// `clone` = copie decorativa din banda rulanta: link-urile ies din ordinea de Tab.
function linkify(text: string, clone: boolean) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={clone ? -1 : undefined}
        className="font-medium break-all text-brand-500 underline decoration-brand-500/30 underline-offset-2 transition hover:decoration-brand-500"
      >
        {part}
      </a>
    ) : (
      part
    )
  );
}

export default function Events({ events }: { events: CommunityEvent[] }) {
  // Fara intrari in events.yml, sectiunea nu se afiseaza deloc.
  if (events.length === 0) return null;

  return (
    <section id="events" className="relative scroll-mt-24 pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
            Evenimente realizate de comunitatea noastră
          </h2>
        </div>
      </div>

      <Marquee
        items={events}
        label="Evenimente"
        secondsPerItem={12}
        minItems={6}
        renderItem={(event, clone, key) => (
          <li
            key={key}
            className="glass group flex w-[19rem] flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-brand-500/30 hover:bg-surface-hover sm:w-[22rem]"
          >
            {/* object-cover: poza umple rama 16:9, orice format ar avea. */}
            {event.photo && (
              <Image
                src={event.photo}
                alt={event.name}
                width={640}
                height={360}
                className="aspect-video w-full border-b border-line object-cover"
              />
            )}

            <div className="p-6">
              <h3 className="font-display text-[17px] font-semibold tracking-tight">
                {event.name}
              </h3>
              {event.description && (
                <p className="mt-3 text-[14.5px] leading-relaxed whitespace-pre-line text-ink-muted">
                  {linkify(event.description, clone)}
                </p>
              )}
            </div>
          </li>
        )}
      />
    </section>
  );
}
