"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Play } from "lucide-react";
import Link from "@/components/site/research-link";
import { videoObjectSchema } from "@/lib/seo";

export interface VideoEmbedProps {
  youtubeId: string;
  title: string;
  description: string;
  uploadDate?: string;
  duration?: string;
  thumbnailUrl?: string;
  articleUrl?: string;
  emitSchema?: boolean;
  orientation?: "portrait" | "landscape";
  highlights?: readonly string[];
}

export default function VideoEmbed({
  youtubeId,
  title,
  description,
  uploadDate,
  duration,
  thumbnailUrl,
  articleUrl,
  emitSchema = true,
  orientation = "portrait",
  highlights,
}: VideoEmbedProps) {
  const [activated, setActivated] = useState(false);

  const safeThumbnail =
    thumbnailUrl ??
    (orientation === "portrait"
      ? `https://i.ytimg.com/vi/${youtubeId}/oardefault.jpg`
      : `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
  const embedUrl = `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`;
  const watchUrl =
    orientation === "portrait"
      ? `https://youtube.com/shorts/${youtubeId}`
      : `https://www.youtube.com/watch?v=${youtubeId}`;

  const schema =
    emitSchema && uploadDate
      ? videoObjectSchema({
          name: title,
          description,
          embedUrl,
          contentUrl: watchUrl,
          thumbnailUrl: safeThumbnail,
          uploadDate,
          duration,
        })
      : null;

  const frameContent = activated ? (
    <iframe
      src={`${embedUrl}&autoplay=1`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      loading="lazy"
    />
  ) : (
    <button
      type="button"
      className="funnel-video-facade"
      onClick={() => setActivated(true)}
      aria-label={`Play video: ${title}`}
    >
      <img
        src={safeThumbnail}
        alt={title}
        width={orientation === "portrait" ? 1080 : 480}
        height={orientation === "portrait" ? 1920 : 360}
        loading={orientation === "portrait" ? "eager" : "lazy"}
      />
      <span className="funnel-video-scrim" aria-hidden="true" />
      <span className="funnel-video-play" aria-hidden="true">
        <Play size={20} fill="currentColor" strokeWidth={1.5} />
        <span>Play</span>
      </span>
    </button>
  );

  if (orientation === "portrait") {
    return (
      <figure className="funnel-video-showcase">
        {schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
          />
        )}
        <div className="funnel-video-portrait-frame">{frameContent}</div>
        <figcaption className="funnel-video-companion">
          <span className="funnel-video-badge">Short Explainer · 9:16</span>
          <h3 className="funnel-video-companion-title">{title}</h3>
          <p className="funnel-video-companion-desc">{description}</p>
          {highlights && highlights.length > 0 ? (
            <ul className="funnel-video-highlights">
              {highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} strokeWidth={2.1} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="funnel-video-cta-row">
            <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="funnel-video-btn-primary">
              <span>Watch on YouTube</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            {articleUrl ? (
              <Link href={articleUrl} className="funnel-video-btn-secondary">
                <span>Read full guide</span>
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
          <noscript>
            <p className="funnel-video-noscript">
              <a href={watchUrl} target="_blank" rel="noopener noreferrer">
                Watch &ldquo;{title}&rdquo; on YouTube
              </a>
            </p>
          </noscript>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="funnel-video-figure">
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      )}
      <div className="funnel-video-frame">{frameContent}</div>
      <figcaption className="funnel-video-caption">
        <span className="funnel-video-title">{title}</span>
        <span className="funnel-video-links">
          <a href={watchUrl} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
          </a>
          {articleUrl && <Link href={articleUrl}>Read full guide</Link>}
        </span>
      </figcaption>
      <noscript>
        <p className="funnel-video-noscript">
          <a href={watchUrl} target="_blank" rel="noopener noreferrer">
            Watch &ldquo;{title}&rdquo; on YouTube
          </a>
        </p>
      </noscript>
    </figure>
  );
}
