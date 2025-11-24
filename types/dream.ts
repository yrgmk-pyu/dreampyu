// 夢の要素を構造化した型定義

export interface DreamCharacter {
  type: 'person' | 'animal' | 'creature' | 'object';
  name: string;
  features: string[];
  relationship: 'known' | 'unknown' | 'family' | 'friend' | 'stranger' | 'celebrity' | 'self';
  occupation?: string;
  emotion?: string;
}

export interface DreamAction {
  subject: string;
  verb: string;
  object?: string;
  emotion?: string;
}

export interface DreamLocation {
  place?: string;
  placeType?: 'indoor' | 'outdoor' | 'specific';
  weather?: string;
  timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night' | 'unknown';
  season?: 'spring' | 'summer' | 'autumn' | 'winter' | 'unknown';
  era?: 'past' | 'present' | 'future' | 'timeless';
}

export interface DreamPerspective {
  viewpoint: 'first-person' | 'third-person' | 'observer';
  role: 'participant' | 'observer' | 'victim' | 'hero';
  emotionalState: string[];
}

export interface DreamElements {
  characters: DreamCharacter[];
  actions: DreamAction[];
  location: DreamLocation;
  perspective: DreamPerspective;
  colors: string[];
  numbers?: number[];
  symbols: string[];
  emotions: string[];
  relationships: Array<{
    person: string;
    type: string;
  }>;
}

export interface SearchResult {
  element: string;
  meanings: Array<{
    source: string;
    interpretation: string;
    url?: string;
  }>;
}

export interface FinalInterpretation {
  summary: string;
  positiveAspects: string[];
  negativeAspects: string[];
  psychologicalInterpretation: string;
  spiritualInterpretation?: string;
  actionableAdvice: string[];
  confidenceScore: number;
}

export interface DreamAnalysisResult {
  originalText: string;
  extractedElements: DreamElements;
  searchResults: SearchResult[];
  finalInterpretation: FinalInterpretation;
}
