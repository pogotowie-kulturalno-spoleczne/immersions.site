export const getSocialMediaItems = (socialMediaLinks: SocialMediaLinks): SocialMediaItem[] => [
  { title: 'Soundcloud', href: socialMediaLinks?.soundcloudUrl },
  { title: 'Instagram', href: socialMediaLinks?.instagramUrl },
  { title: 'YouTube', href: socialMediaLinks?.youtubeUrl },
  { title: 'Facebook', href: socialMediaLinks?.facebookUrl },
].filter((item) => item.href)
