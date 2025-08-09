import domainsData from '../data/domains.json';

export interface OfficialDomain {
  id: number;
  domain: string;
  status: 'online' | 'offline';
  response_time: number;
  created_at: string;
}

export function getOfficialDomains(): OfficialDomain[] {
  return domainsData.officialDomains;
}

export function verifyDomain(url: string): { isOfficial: boolean; domain: string } {
  try {
    // Clean and normalize the input URL
    let cleanUrl = url.trim().toLowerCase();
    
    // Add protocol if missing
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = `https://${cleanUrl}`;
    }
    
    const urlObj = new URL(cleanUrl);
    let domain = urlObj.hostname.replace(/^www\./, '').toLowerCase();
    
    // Get official domains and normalize them for comparison
    const domains = getOfficialDomains();
    const isOfficial = domains.some(officialDomain => {
      const normalizedOfficialDomain = officialDomain.domain.toLowerCase();
      return normalizedOfficialDomain === domain;
    });
    
    return { isOfficial, domain };
  } catch (error) {
    // If URL parsing fails, try to extract domain manually
    let cleanDomain = url.trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .split('/')[0]
      .split('?')[0]
      .split('#')[0];
    
    const domains = getOfficialDomains();
    const isOfficial = domains.some(officialDomain => {
      const normalizedOfficialDomain = officialDomain.domain.toLowerCase();
      return normalizedOfficialDomain === cleanDomain;
    });
    
    return { isOfficial, domain: cleanDomain };
  }
}