'use client';

import { SearchResult } from '@/types/dream';

interface SearchResultsProps {
  results: SearchResult[];
}

export default function SearchResults({ results }: SearchResultsProps) {
  return (
    <div className="dream-card p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4 text-purple-800">
        📚 各要素の夢占い解釈
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        複数の夢占いサイトから収集した、各要素の一般的な意味です
      </p>

      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {results.map((result, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200"
          >
            <h3 className="font-bold text-purple-700 mb-2 flex items-center gap-2">
              <span className="text-lg">🔮</span>
              {result.element}
            </h3>
            <div className="space-y-2">
              {result.meanings.map((meaning, mIndex) => (
                <div key={mIndex} className="bg-white p-3 rounded-md">
                  <div className="text-xs text-purple-600 font-semibold mb-1">
                    {meaning.source}
                  </div>
                  <p className="text-sm text-gray-700">{meaning.interpretation}</p>
                  {meaning.url && (
                    <a
                      href={meaning.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-500 hover:underline mt-1 inline-block"
                    >
                      詳しく見る →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
