import { GoogleGenerativeAI } from '@google/generative-ai';
import { DreamElements, FinalInterpretation, SearchResult } from '@/types/dream';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

/**
 * 夢の内容から要素を抽出する
 */
export async function extractDreamElements(dreamText: string): Promise<DreamElements> {
  const prompt = `
あなたは夢分析の専門家です。以下の夢の内容から、できるだけ詳細に要素を抽出してください。

【夢の内容】
${dreamText}

【抽出してほしい項目】
1. 登場人物・生物（種類、名前、特徴、関係性、職業、感情）
2. 行動・出来事（誰が何をしたか）
3. 場所・環境（具体的な場所、場所のタイプ、天気、時間帯、季節、時代背景）
4. 視点（一人称/三人称、夢主の役割、感情状態）
5. 色・数字・シンボル
6. 全体的な感情・雰囲気
7. 人間関係（知人/知らない人/家族など）

以下のJSON形式で出力してください：
{
  "characters": [
    {
      "type": "person | animal | creature | object",
      "name": "名前",
      "features": ["特徴1", "特徴2"],
      "relationship": "known | unknown | family | friend | stranger | celebrity | self",
      "occupation": "職業（あれば）",
      "emotion": "感情（あれば）"
    }
  ],
  "actions": [
    {
      "subject": "主語",
      "verb": "動詞",
      "object": "目的語",
      "emotion": "感情"
    }
  ],
  "location": {
    "place": "場所の説明",
    "placeType": "indoor | outdoor | specific",
    "weather": "天気",
    "timeOfDay": "morning | afternoon | evening | night | unknown",
    "season": "spring | summer | autumn | winter | unknown",
    "era": "past | present | future | timeless"
  },
  "perspective": {
    "viewpoint": "first-person | third-person | observer",
    "role": "participant | observer | victim | hero",
    "emotionalState": ["感情1", "感情2"]
  },
  "colors": ["色1", "色2"],
  "numbers": [数字1, 数字2],
  "symbols": ["シンボル1", "シンボル2"],
  "emotions": ["感情1", "感情2"],
  "relationships": [
    {
      "person": "人物",
      "type": "関係性"
    }
  ]
}

JSONのみを返してください。説明文は不要です。
`;

  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // JSONを抽出（```json ... ``` のようにマークダウンで囲まれている場合も対応）
  let jsonText = text.trim();
  if (jsonText.startsWith('```json')) {
    jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?$/g, '');
  } else if (jsonText.startsWith('```')) {
    jsonText = jsonText.replace(/```\n?/g, '');
  }

  return JSON.parse(jsonText) as DreamElements;
}

/**
 * 検索結果から総合的な解釈を生成する
 */
export async function generateFinalInterpretation(
  dreamText: string,
  elements: DreamElements,
  searchResults: SearchResult[]
): Promise<FinalInterpretation> {
  // 検索結果をテキストにまとめる
  const searchResultsText = searchResults
    .map((result) => {
      const meanings = result.meanings
        .map((m) => `  - ${m.source}: ${m.interpretation}`)
        .join('\n');
      return `【${result.element}】\n${meanings}`;
    })
    .join('\n\n');

  const prompt = `
あなたは夢分析の専門家です。以下の情報から、総合的な夢の解釈を生成してください。

【元の夢の内容】
${dreamText}

【抽出された要素】
${JSON.stringify(elements, null, 2)}

【各要素の一般的な意味（複数の夢占いサイトから収集）】
${searchResultsText}

【指示】
上記の情報を元に、この夢の総合的な解釈を以下の形式で生成してください：

1. 要約（全体的な意味を2-3文で）
2. ポジティブな側面（箇条書き）
3. ネガティブな側面または注意点（箇条書き）
4. 心理学的解釈（深層心理や無意識の示唆）
5. スピリチュアル的解釈（精神的成長や象徴的意味）
6. 実践的アドバイス（この夢を見た人が取るべき行動、箇条書き）
7. 信頼度スコア（0-100、要素の一致度や解釈の明確さに基づく）

以下のJSON形式で出力してください：
{
  "summary": "要約文",
  "positiveAspects": ["ポジティブ1", "ポジティブ2"],
  "negativeAspects": ["ネガティブ1", "ネガティブ2"],
  "psychologicalInterpretation": "心理学的解釈",
  "spiritualInterpretation": "スピリチュアル的解釈",
  "actionableAdvice": ["アドバイス1", "アドバイス2"],
  "confidenceScore": 85
}

JSONのみを返してください。説明文は不要です。
`;

  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // JSONを抽出
  let jsonText = text.trim();
  if (jsonText.startsWith('```json')) {
    jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?$/g, '');
  } else if (jsonText.startsWith('```')) {
    jsonText = jsonText.replace(/```\n?/g, '');
  }

  return JSON.parse(jsonText) as FinalInterpretation;
}
