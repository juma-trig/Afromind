export function getApiUrl(path: string): string {
  // Always clean the path first
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  
  // Use the full URL if we're on mobile/native or running via file:// protocol
  const isCapacitor = 
    typeof window !== 'undefined' && 
    (window.location.hostname === 'localhost' || 
     window.location.hostname === '127.0.0.1' || 
     window.location.protocol.startsWith('http') === false ||
     (window as any).Capacitor !== undefined);

  if (isCapacitor) {
    const baseUrl = (typeof process !== 'undefined' && process.env && process.env.APP_URL)
      ? process.env.APP_URL
      : 'https://ais-pre-mmz43lnwnha26cd77hsf7a-909378675404.europe-west2.run.app';
    const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    return `${cleanBaseUrl}${cleanPath}`;
  }
  return cleanPath;
}
