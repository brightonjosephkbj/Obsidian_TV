// JS media engine shim. Replaces utils/mediaEngine (native, removed).
// Each export keeps the old name so existing screens need no changes.
// TODO: wire these to the Node/JS engine.
const notWired = (name) => async () => {
  throw new Error(name + ': media engine is not available in this build yet');
};

export const searchThroth = notWired('searchThroth');
export const searchMoviesThroth = notWired('searchMoviesThroth');
export const popularMoviesThroth = notWired('popularMoviesThroth');
export const movieDetailsThroth = notWired('movieDetailsThroth');
export const extractMovieThroth = notWired('extractMovieThroth');
export const musicSearchThroth = notWired('musicSearchThroth');
export const musicStreamThroth = notWired('musicStreamThroth');
export const musicDownloadThroth = notWired('musicDownloadThroth');
export const youtubeDownloadThroth = notWired('youtubeDownloadThroth');
export const diagnoseCdpThroth = notWired('diagnoseCdpThroth');
export const setWebContentsDebuggingEnabled = async () => false;
