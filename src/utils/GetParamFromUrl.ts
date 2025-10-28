export const getParamFromUrl = (url: string, param: string): string | null => {
  try {
    const urlObj = new URL(url);
    return urlObj.searchParams.get(param);
  } catch (error) {
    console.error('Invalid URL:', error);
    return null;
  }
};
