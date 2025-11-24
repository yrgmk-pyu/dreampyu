'use client';

import { useState } from 'react';

interface DreamInputProps {
  onSubmit: (dreamText: string) => void;
  isLoading: boolean;
}

export default function DreamInput({ onSubmit, isLoading }: DreamInputProps) {
  const [dreamText, setDreamText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dreamText.trim()) {
      onSubmit(dreamText);
    }
  };

  return (
    <div className="dream-card p-8 mb-8">
      <h1 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
        ✨ 夢占いサーチエンジン ✨
      </h1>
      <p className="text-center text-gray-600 mb-6">
        あなたが見た夢を教えてください。AIが要素を分析して、総合的な解釈をお届けします。
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="dream" className="block text-sm font-medium text-gray-700 mb-2">
            夢の内容を詳しく書いてください
          </label>
          <textarea
            id="dream"
            rows={6}
            className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-400 transition-colors resize-none"
            placeholder="例：金黄色の猫が蛇を食べる夢を見ました。場所は古い日本家屋で、私は三人称視点で観察していました。天気は晴れで、朝の光が差し込んでいました..."
            value={dreamText}
            onChange={(e) => setDreamText(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            disabled={isLoading || !dreamText.trim()}
            className="dream-button disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="loading-spinner w-5 h-5"></div>
                解析中...
              </span>
            ) : (
              '夢を解析する'
            )}
          </button>
        </div>
      </form>

      <div className="mt-6 p-4 bg-purple-50 rounded-lg">
        <h3 className="font-semibold text-purple-800 mb-2">💡 ヒント</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• 登場人物や動物の特徴（色、大きさ、感情など）</li>
          <li>• 場所、天気、時間帯、季節</li>
          <li>• 何が起きたか（行動や出来事）</li>
          <li>• 一人称視点か三人称視点か</li>
          <li>• 知っている人か知らない人か</li>
          <li>• 感じた感情や雰囲気</li>
        </ul>
      </div>
    </div>
  );
}
