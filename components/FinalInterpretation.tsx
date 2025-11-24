'use client';

import { FinalInterpretation } from '@/types/dream';

interface FinalInterpretationProps {
  interpretation: FinalInterpretation;
}

export default function FinalInterpretation({ interpretation }: FinalInterpretationProps) {
  return (
    <div className="dream-card p-8 mb-8">
      <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
        ✨ 総合的な夢の解釈 ✨
      </h2>

      {/* 信頼度スコア */}
      <div className="flex items-center justify-center mb-6">
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-2">信頼度スコア</div>
          <div className="relative w-32 h-32">
            <svg className="transform -rotate-90 w-32 h-32">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#e9d5ff"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#c084fc"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - interpretation.confidenceScore / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold text-purple-600">
                {interpretation.confidenceScore}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 要約 */}
      <div className="mb-6 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl">
        <h3 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
          <span className="text-xl">🌙</span>
          要約
        </h3>
        <p className="text-gray-800 leading-relaxed">{interpretation.summary}</p>
      </div>

      {/* ポジティブな側面 */}
      <div className="mb-6 p-6 bg-green-50 rounded-xl border-2 border-green-200">
        <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2">
          <span className="text-xl">🌟</span>
          ポジティブな側面
        </h3>
        <ul className="space-y-2">
          {interpretation.positiveAspects.map((aspect, index) => (
            <li key={index} className="flex items-start gap-2 text-gray-700">
              <span className="text-green-500 mt-1">✓</span>
              <span>{aspect}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ネガティブな側面 */}
      {interpretation.negativeAspects.length > 0 && (
        <div className="mb-6 p-6 bg-orange-50 rounded-xl border-2 border-orange-200">
          <h3 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
            <span className="text-xl">⚠️</span>
            注意すべき点
          </h3>
          <ul className="space-y-2">
            {interpretation.negativeAspects.map((aspect, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-700">
                <span className="text-orange-500 mt-1">!</span>
                <span>{aspect}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 心理学的解釈 */}
      <div className="mb-6 p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
        <h3 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
          <span className="text-xl">🧠</span>
          心理学的解釈
        </h3>
        <p className="text-gray-700 leading-relaxed">
          {interpretation.psychologicalInterpretation}
        </p>
      </div>

      {/* スピリチュアル的解釈 */}
      {interpretation.spiritualInterpretation && (
        <div className="mb-6 p-6 bg-purple-50 rounded-xl border-2 border-purple-200">
          <h3 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
            <span className="text-xl">🔮</span>
            スピリチュアル的解釈
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {interpretation.spiritualInterpretation}
          </p>
        </div>
      )}

      {/* 実践的アドバイス */}
      <div className="p-6 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border-2 border-purple-200">
        <h3 className="font-bold text-purple-800 mb-3 flex items-center gap-2">
          <span className="text-xl">💡</span>
          実践的アドバイス
        </h3>
        <ul className="space-y-2">
          {interpretation.actionableAdvice.map((advice, index) => (
            <li key={index} className="flex items-start gap-2 text-gray-700">
              <span className="text-purple-500 mt-1">→</span>
              <span>{advice}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
