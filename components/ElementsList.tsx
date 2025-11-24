'use client';

import { DreamElements } from '@/types/dream';

interface ElementsListProps {
  elements: DreamElements;
}

export default function ElementsList({ elements }: ElementsListProps) {
  return (
    <div className="dream-card p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4 text-purple-800">
        🔍 抽出された夢の要素
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        {/* キャラクター */}
        {elements.characters.length > 0 && (
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-700 mb-2">👥 登場人物・生物</h3>
            <ul className="space-y-2">
              {elements.characters.map((char, index) => (
                <li key={index} className="text-sm">
                  <span className="font-medium">{char.name}</span>
                  {char.features.length > 0 && (
                    <span className="text-gray-600"> ({char.features.join(', ')})</span>
                  )}
                  <div className="text-xs text-gray-500 mt-1">
                    関係: {char.relationship}
                    {char.occupation && ` | 職業: ${char.occupation}`}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* アクション */}
        {elements.actions.length > 0 && (
          <div className="bg-pink-50 p-4 rounded-lg">
            <h3 className="font-semibold text-pink-700 mb-2">⚡ 行動・出来事</h3>
            <ul className="space-y-2">
              {elements.actions.map((action, index) => (
                <li key={index} className="text-sm">
                  <span className="font-medium">{action.subject}</span>が
                  {action.object && <span className="font-medium">{action.object}</span>}を
                  <span className="font-medium text-pink-600">{action.verb}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 場所 */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold text-blue-700 mb-2">📍 場所・環境</h3>
          <ul className="text-sm space-y-1">
            {elements.location.place && (
              <li><span className="text-gray-600">場所:</span> {elements.location.place}</li>
            )}
            {elements.location.weather && (
              <li><span className="text-gray-600">天気:</span> {elements.location.weather}</li>
            )}
            {elements.location.timeOfDay && (
              <li><span className="text-gray-600">時間帯:</span> {elements.location.timeOfDay}</li>
            )}
            {elements.location.era && (
              <li><span className="text-gray-600">時代:</span> {elements.location.era}</li>
            )}
          </ul>
        </div>

        {/* 視点 */}
        <div className="bg-indigo-50 p-4 rounded-lg">
          <h3 className="font-semibold text-indigo-700 mb-2">👁️ 視点・感情</h3>
          <ul className="text-sm space-y-1">
            <li><span className="text-gray-600">視点:</span> {elements.perspective.viewpoint}</li>
            <li><span className="text-gray-600">役割:</span> {elements.perspective.role}</li>
            {elements.perspective.emotionalState.length > 0 && (
              <li><span className="text-gray-600">感情:</span> {elements.perspective.emotionalState.join(', ')}</li>
            )}
          </ul>
        </div>

        {/* 色 */}
        {elements.colors.length > 0 && (
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-semibold text-yellow-700 mb-2">🎨 色</h3>
            <div className="flex flex-wrap gap-2">
              {elements.colors.map((color, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white rounded-full text-sm font-medium border-2 border-yellow-200"
                >
                  {color}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* シンボル */}
        {elements.symbols.length > 0 && (
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-700 mb-2">✨ シンボル・特徴</h3>
            <div className="flex flex-wrap gap-2">
              {elements.symbols.map((symbol, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white rounded-full text-sm font-medium border-2 border-green-200"
                >
                  {symbol}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
