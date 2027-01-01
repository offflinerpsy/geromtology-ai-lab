import { getGuideSocial } from '@/config/guide-socials';
import { SOCIAL_LINKS } from '@/config/socials';
import VideoEmbed from '@/components/funnel/VideoEmbed';
import styles from '@/app/articles/[slug]/reader.module.css';

const profiles = [SOCIAL_LINKS.instagram, SOCIAL_LINKS.youtube, SOCIAL_LINKS.facebook];

export default function GuideSocialBridge({ slug, title }: { slug: string; title: string }) {
  const entry = getGuideSocial(slug);
  if (!entry?.youtubeId && !entry?.instagramReelUrl && !entry?.facebookReelUrl) {
    return (
      <div className={styles.socialLinks}>
        <span>Short videos accompany our guides on</span>
        {profiles.map(({ key, label, handle, url }) => (
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={label + ' ' + handle}>
            {label}
          </a>
        ))}
      </div>
    );
  }

  return (
    <>
      {entry.youtubeId && (
        <VideoEmbed
          youtubeId={entry.youtubeId}
          title={entry.title ?? title}
          description={entry.description ?? title}
          uploadDate={entry.uploadDate}
          duration={entry.duration}
        />
      )}
      {(entry.instagramReelUrl || entry.facebookReelUrl) && (
        <div className={styles.socialLinks}>
          {entry.instagramReelUrl && (
            <a href={entry.instagramReelUrl} target="_blank" rel="noopener noreferrer">
              Watch the short explainer on Instagram
            </a>
          )}
          {entry.facebookReelUrl && (
            <a href={entry.facebookReelUrl} target="_blank" rel="noopener noreferrer">
              Watch the short explainer on Facebook
            </a>
          )}
        </div>
      )}
    </>
  );
}
