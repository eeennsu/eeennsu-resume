import type { IVelogPost } from '@shared/types/velog';

export const getLatestReleasedAt = (posts: IVelogPost[]): string | null =>
  posts.reduce<string | null>((latest, post) => {
    if (!post.releasedAt) return latest;
    if (!latest) return post.releasedAt;
    return Date.parse(post.releasedAt) > Date.parse(latest) ? post.releasedAt : latest;
  }, null);
