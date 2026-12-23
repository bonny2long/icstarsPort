export const chefBonBonCrop = { aspectRatio: 45 / 64, offsetY: "-9.8%" };

export function getBmRadioScreens(images) {
  return [
    {
      key: "nowPlaying",
      label: "Now playing",
      alt: "BM Radio now-playing interface with album art and audio controls",
      image: images.nowPlaying,
      crop: { aspectRatio: 53 / 100, offsetY: "-9.4%" },
      primary: true,
    },
    {
      key: "library",
      label: "Library",
      alt: "BM Radio artist library with browsing and playback controls",
      caption: "Browse artists in the library and start playback.",
      image: images.library,
      crop: { aspectRatio: 60 / 100, offsetY: "-12.2%" },
    },
    {
      key: "audiobook",
      label: "Audiobooks",
      alt: "BM Radio audiobook playback interface with progress and speed controls",
      caption: "Resume audiobooks and adjust playback speed.",
      image: images.audiobook,
      crop: { aspectRatio: 60 / 100, offsetY: "-12.2%" },
    },
  ];
}
