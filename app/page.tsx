'use client';

import { useState } from 'react';
import DreamInput from '@/components/DreamInput';
import ElementsList from '@/components/ElementsList';
import SearchResults from '@/components/SearchResults';
import FinalInterpretation from '@/components/FinalInterpretation';
import { DreamElements, SearchResult, FinalInterpretation as FinalInterpretationType } from '@/types/dream';

type AnalysisStep = 'input' | 'extracting' | 'searching' | 'interpreting' | 'complete';

export default function Home() {
  const [step, setStep] = useState<AnalysisStep>('input');
  const [dreamText, setDreamText] = useState('');
  const [elements, setElements] = useState<DreamElements | null>(null);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [interpretation, setInterpretation] = useState<FinalInterpretationType | null>(null);

  const handleDreamSubmit = async (text: string) => {
    setDreamText(text);
    setStep('extracting');

    try {
      // ステップ1: 要素抽出
      const extractResponse = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dreamText: text }),
      });

      if (!extractResponse.ok) {
        throw new Error('要素の抽出に失敗しました');
      }

      const { elements: extractedElements } = await extractResponse.json();
      setElements(extractedElements);
      setStep('searching');

      // ステップ2: 各要素の意味を検索
      const searchResponse = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ elements: extractedElements }),
      });

      if (!searchResponse.ok) {
        throw new Error('検索に失敗しました');
      }

      const { searchResults: results } = await searchResponse.json();
      setSearchResults(results);
      setStep('interpreting');

      // ステップ3: 総合解釈を生成
      const interpretResponse = await fetch('/api/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dreamText: text,
          elements: extractedElements,
          searchResults: results,
        }),
      });

      if (!interpretResponse.ok) {
        throw new Error('解釈の生成に失敗しました');
      }

      const { interpretation: finalInterpretation } = await interpretResponse.json();
      setInterpretation(finalInterpretation);
      setStep('complete');
    } catch (error) {
      console.error('Error analyzing dream:', error);
      alert('エラーが発生しました。もう一度お試しください。');
      setStep('input');
    }
  };

  const handleReset = () => {
    setStep('input');
    setDreamText('');
    setElements(null);
    setSearchResults([]);
    setInterpretation(null);
  };

  const getStepMessage = () => {
    switch (step) {
      case 'extracting':
        return '夢の要素を抽出しています...';
      case 'searching':
        return '各要素の意味を検索しています...';
      case 'interpreting':
        return '総合的な解釈を生成しています...';
      default:
        return '';
    }
  };

  return (
    <>
      {/* 背景装飾 */}
      <div className="cloud cloud-1"></div>
      <div className="cloud cloud-2"></div>
      <div className="cloud cloud-3"></div>
      <div className="moon"></div>
      <div className="walking-cat">
        <svg viewBox="0 0 50 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 黒猫のSVG */}
          <ellipse cx="25" cy="30" rx="15" ry="8" fill="#1a1a1a" />
          <circle cx="18" cy="15" r="10" fill="#1a1a1a" />
          <circle cx="32" cy="15" r="8" fill="#1a1a1a" />
          {/* 耳 */}
          <path d="M 15 8 L 13 2 L 18 10 Z" fill="#1a1a1a" />
          <path d="M 23 8 L 25 2 L 20 10 Z" fill="#1a1a1a" />
          {/* 目 */}
          <circle cx="17" cy="14" r="2" fill="#fbbf24" />
          <circle cx="23" cy="14" r="2" fill="#fbbf24" />
          <circle cx="17" cy="14" r="1" fill="#000" />
          <circle cx="23" cy="14" r="1" fill="#000" />
          {/* しっぽ */}
          <path d="M 40 25 Q 45 20 48 15" stroke="#1a1a1a" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* メインコンテンツ */}
      <main className="content min-h-screen py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <DreamInput
            onSubmit={handleDreamSubmit}
            isLoading={step !== 'input' && step !== 'complete'}
          />

          {/* ローディング表示 */}
          {step !== 'input' && step !== 'complete' && (
            <div className="dream-card p-8 mb-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="loading-spinner"></div>
              </div>
              <p className="text-purple-700 font-medium">{getStepMessage()}</p>
            </div>
          )}

          {/* 結果表示 */}
          {step === 'complete' && elements && (
            <>
              <ElementsList elements={elements} />
              <SearchResults results={searchResults} />
              {interpretation && <FinalInterpretation interpretation={interpretation} />}

              <div className="text-center">
                <button
                  onClick={handleReset}
                  className="dream-button"
                >
                  別の夢を解析する
                </button>
              </div>
            </>
          )}
        </div>

        {/* フッター */}
        <footer className="text-center mt-16 text-gray-600 text-sm">
          <p>✨ 夢占いサーチエンジン - AI Powered Dream Interpretation ✨</p>
          <p className="mt-2 text-xs">
            このサイトは夢の要素を自動抽出し、複数の夢占い情報源から総合的な解釈を提供します
          </p>
        </footer>
      </main>
    </>
  );
}
