import { SearchResult, DreamElements } from '@/types/dream';

/**
 * 夢占いサイトをシミュレートしたダミーデータ
 * 実際の実装では、Web Scraping APIやGoogle Custom Search APIを使用
 */
const DREAM_DICTIONARY: Record<string, Array<{ source: string; interpretation: string }>> = {
  '猫': [
    {
      source: '夢占い辞典A',
      interpretation: '猫は独立心、自由、女性性、直感を象徴します。特に幸運や豊かさの前兆とされています。',
    },
    {
      source: '夢占いサイトB',
      interpretation: '猫の夢は、あなたの女性的な側面や、自己の内面にある独立性を表しています。',
    },
    {
      source: 'ドリームナビ',
      interpretation: '猫は神秘的な力や直感力の高まりを示します。新しい気づきが得られる時期です。',
    },
  ],
  '蛇': [
    {
      source: '夢占い辞典A',
      interpretation: '蛇は変化、再生、治癒、あるいは危険や誘惑を象徴します。人生の大きな転換期を示すことが多いです。',
    },
    {
      source: '夢占いサイトB',
      interpretation: '蛇は生命力やエネルギーの象徴です。恐怖を感じた場合は、潜在的な不安を表している可能性があります。',
    },
    {
      source: 'ドリームナビ',
      interpretation: '蛇は知恵や霊的な力を表します。脱皮することから、古い自分からの変容を意味します。',
    },
  ],
  '食べる': [
    {
      source: '夢占い辞典A',
      interpretation: '何かを食べる夢は、知識や経験を吸収すること、または欲望を満たすことを表します。',
    },
    {
      source: '夢占いサイトB',
      interpretation: '食べる行為は、対象のエネルギーや特性を自分のものにしようとする心の働きです。',
    },
    {
      source: 'ドリームナビ',
      interpretation: '食べる夢は統合と成長の象徴。新しい能力や知識を取り込もうとしています。',
    },
  ],
  '金色': [
    {
      source: '夢占い辞典A',
      interpretation: '金色は成功、豊かさ、価値、神聖さを象徴します。幸運の前兆とされることが多いです。',
    },
    {
      source: '夢占いサイトB',
      interpretation: '金色は高い価値や尊厳を表します。自己価値の高まりや成功を暗示します。',
    },
  ],
  '黄色': [
    {
      source: '夢占い辞典A',
      interpretation: '黄色は知性、楽観性、注意を象徴します。明るいエネルギーと警告の両方の意味があります。',
    },
    {
      source: '夢占いサイトB',
      interpretation: '黄色は創造性や希望を表しますが、時には警戒心や不安を示すこともあります。',
    },
  ],
  '一人称視点': [
    {
      source: '夢占い辞典A',
      interpretation: '一人称視点の夢は、その出来事を直接的に体験していることを示し、より個人的で重要なメッセージです。',
    },
  ],
  '三人称視点': [
    {
      source: '夢占い辞典A',
      interpretation: '三人称視点の夢は、客観的に自分を見ている状態。自己認識や自己評価に関連します。',
    },
  ],
  '知らない人': [
    {
      source: '夢占い辞典A',
      interpretation: '知らない人は、あなた自身の知られざる一面や、新しい可能性を象徴しています。',
    },
    {
      source: 'ドリームナビ',
      interpretation: '見知らぬ人物は、まだ気づいていない自分の側面や未来の可能性を表します。',
    },
  ],
};

/**
 * キーワードから関連する夢占いの意味を検索
 */
function searchKeyword(keyword: string): Array<{ source: string; interpretation: string }> {
  // 完全一致を探す
  if (DREAM_DICTIONARY[keyword]) {
    return DREAM_DICTIONARY[keyword];
  }

  // 部分一致を探す
  const results: Array<{ source: string; interpretation: string }> = [];
  for (const [key, value] of Object.entries(DREAM_DICTIONARY)) {
    if (keyword.includes(key) || key.includes(keyword)) {
      results.push(...value);
    }
  }

  // 見つからない場合は一般的な解釈を返す
  if (results.length === 0) {
    return [
      {
        source: '一般的な夢占い',
        interpretation: `${keyword}に関する夢は、あなたの潜在意識からのメッセージです。その象徴する意味を自分なりに考えてみましょう。`,
      },
    ];
  }

  return results;
}

/**
 * 抽出された要素から検索すべきキーワードを生成
 */
function generateSearchKeywords(elements: DreamElements): string[] {
  const keywords: string[] = [];

  // キャラクター
  elements.characters.forEach((char) => {
    keywords.push(char.name);
    char.features.forEach((feature) => keywords.push(feature));
    if (char.occupation) keywords.push(char.occupation);

    // 関係性も検索
    if (char.relationship === 'unknown') {
      keywords.push('知らない人');
    } else if (char.relationship === 'family') {
      keywords.push('家族');
    }
  });

  // アクション
  elements.actions.forEach((action) => {
    keywords.push(action.verb);
    // 組み合わせも追加
    if (action.subject && action.object) {
      keywords.push(`${action.subject}が${action.object}を${action.verb}`);
    }
  });

  // 場所
  if (elements.location.place) {
    keywords.push(elements.location.place);
  }
  if (elements.location.weather) {
    keywords.push(elements.location.weather);
  }

  // 視点
  if (elements.perspective.viewpoint === 'first-person') {
    keywords.push('一人称視点');
  } else if (elements.perspective.viewpoint === 'third-person') {
    keywords.push('三人称視点');
  }

  // 色
  keywords.push(...elements.colors);

  // シンボル
  keywords.push(...elements.symbols);

  // 感情
  keywords.push(...elements.emotions);

  // 重複を削除
  return Array.from(new Set(keywords));
}

/**
 * 複数の要素を並行検索
 */
export async function searchDreamMeanings(elements: DreamElements): Promise<SearchResult[]> {
  const keywords = generateSearchKeywords(elements);

  // 各キーワードを検索（実際はここで並行処理）
  const results: SearchResult[] = keywords.map((keyword) => {
    const meanings = searchKeyword(keyword);
    return {
      element: keyword,
      meanings,
    };
  });

  // 結果が多い場合は重要なものだけに絞る
  return results.filter((r) => r.meanings.length > 0);
}

/**
 * 実際の実装例：Google Custom Search APIを使う場合
 *
 * export async function searchWithGoogle(keyword: string): Promise<SearchResult> {
 *   const apiKey = process.env.GOOGLE_API_KEY;
 *   const searchEngineId = process.env.GOOGLE_SEARCH_ENGINE_ID;
 *
 *   const query = `${keyword} 夢占い 意味`;
 *   const url = `https://www.googleapis.com/customsearch/v1?key=${apiKey}&cx=${searchEngineId}&q=${encodeURIComponent(query)}`;
 *
 *   const response = await fetch(url);
 *   const data = await response.json();
 *
 *   // スクレイピングまたはスニペットから解釈を抽出
 *   const meanings = data.items.map(item => ({
 *     source: item.displayLink,
 *     interpretation: item.snippet,
 *     url: item.link
 *   }));
 *
 *   return { element: keyword, meanings };
 * }
 */
