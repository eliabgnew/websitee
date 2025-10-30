// Google Sheets API Integration Service
interface AIToolData {
  name: string;
  description: string;
  category: string;
  pricing: 'free' | 'paid';
  features: string[];
  icon: string;
  link?: string;
  rating?: number;
  popular?: boolean;
}

class GoogleSheetsService {
  private apiKey: string;
  private spreadsheetId: string;

  constructor(apiKey: string, spreadsheetId: string) {
    this.apiKey = apiKey;
    this.spreadsheetId = spreadsheetId;
  }

  async fetchAITools(): Promise<AIToolData[]> {
    try {
      const range = 'AI Tools!A2:H100'; // Adjust range based on your sheet structure
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/${range}?key=${this.apiKey}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Google Sheets API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data.values || data.values.length === 0) {
        throw new Error('No data found in the sheet');
      }

      return data.values.map((row: string[]) => ({
        name: row[0] || '',
        description: row[1] || '',
        category: row[2] || '',
        pricing: (row[3]?.toLowerCase() === 'paid' ? 'paid' : 'free') as 'free' | 'paid',
        features: row[4] ? row[4].split(',').map(f => f.trim()) : [],
        icon: this.getIconFromName(row[5] || row[0] || ''),
        link: row[6] || '',
        rating: row[7] ? parseFloat(row[7]) : undefined,
        popular: row[8]?.toLowerCase() === 'true' || false
      })).filter(tool => tool.name && tool.description); // Filter out empty entries

    } catch (error) {
      console.error('Error fetching from Google Sheets:', error);
      throw error;
    }
  }

  private getIconFromName(name: string): string {
    const iconMap: { [key: string]: string } = {
      'chatgpt': 'MessageSquare',
      'claude': 'Brain',
      'gemini': 'Sparkles',
      'bing': 'Search',
      'perplexity': 'Search',
      'character': 'Users',
      'hugging face': 'Globe',
      'replicate': 'Zap',
      'gpt-4': 'Code',
      'claude pro': 'Crown',
      'midjourney': 'Palette',
      'dall-e': 'FileText',
      'runway ml': 'Play',
      'jasper': 'FileText',
      'copy.ai': 'FileText',
      'notion ai': 'Settings',
      'suno ai': 'Play'
    };

    const lowerName = name.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (lowerName.includes(key)) {
        return icon;
      }
    }
    return 'Zap'; // Default icon
  }
}

// Singleton instance
let sheetsService: GoogleSheetsService | null = null;

export const initializeGoogleSheets = (apiKey: string, spreadsheetId: string) => {
  sheetsService = new GoogleSheetsService(apiKey, spreadsheetId);
};

export const getAIToolsFromSheets = async (): Promise<AIToolData[]> => {
  if (!sheetsService) {
    throw new Error('Google Sheets service not initialized. Call initializeGoogleSheets first.');
  }
  return await sheetsService.fetchAITools();
};

export const isSheetsServiceInitialized = (): boolean => {
  return sheetsService !== null;
};