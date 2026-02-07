'use client';

import { useState } from 'react';
import { generateBaziChart, type BaziChart } from '@/lib/bazi';
import { recommendCities, type CityRecommendation, type PersonalityTestResult } from '@/lib/recommendation';
import { ALL_QUESTIONS, calculateDimensionScores, type Question, type Answer } from '@/lib/personality-questions';
import { Wuxing } from '@/lib/bazi';

type Step = 'bazi' | 'personality' | 'result';

export default function Home() {
  const [step, setStep] = useState<Step>('bazi');
  const [baziData, setBaziData] = useState<{
    year: number;
    month: number;
    day: number;
    hour: number;
  } | null>(null);
  const [baziChart, setBaziChart] = useState<BaziChart | null>(null);
  const [personalityAnswers, setPersonalityAnswers] = useState<Record<number, Answer>>({});
  const [personalityResult, setPersonalityResult] = useState<PersonalityTestResult | null>(null);
  const [recommendations, setRecommendations] = useState<CityRecommendation[]>([]);

  const handleBaziSubmit = (year: number, month: number, day: number, hour: number) => {
    const chart = generateBaziChart(year, month, day, hour);
    setBaziData({ year, month, day, hour });
    setBaziChart(chart);
    setStep('personality');
  };

  const handlePersonalitySubmit = (answers: Record<number, Answer>) => {
    setPersonalityAnswers(answers);
    
    const { scores, dominantElement, secondaryElement } = calculateDimensionScores(answers);
    
    const dimensionScores = {
      wood: scores.wood,
      fire: scores.fire,
      earth: scores.earth,
      metal: scores.metal,
      water: scores.water
    };

    const usefulGod = baziChart?.usefulGod || [];
    
    const result: PersonalityTestResult = {
      ...dimensionScores,
      dominantElement: mapDimensionToWuxing(dominantElement),
      secondaryElement: mapDimensionToWuxing(secondaryElement)
    };
    
    setPersonalityResult(result);
    
    const recs = recommendCities(usefulGod, result);
    setRecommendations(recs);
    setStep('result');
  };

  const handleRestart = () => {
    setStep('bazi');
    setBaziData(null);
    setBaziChart(null);
    setPersonalityAnswers({});
    setPersonalityResult(null);
    setRecommendations([]);
  };

  return (
    <div className="container">
      <header style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h1 className="title">城市命盘</h1>
        <p className="subtitle">玄学城市推荐系统 · 结合八字命理与性格测试</p>
        <p style={{ fontSize: '0.875rem', color: 'var(--muted)', textAlign: 'center' }}>
          九紫离火运（2024-2043）特别定制版
        </p>
      </header>

      <main>
        {step === 'bazi' && (
          <BaziInput onSubmit={handleBaziSubmit} />
        )}
        
        {step === 'personality' && baziChart && (
          <PersonalityTest 
            onSubmit={handlePersonalitySubmit}
            onBack={() => setStep('bazi')}
          />
        )}
        
        {step === 'result' && baziChart && personalityResult && (
          <Results 
            baziChart={baziChart}
            personalityResult={personalityResult}
            recommendations={recommendations}
            onRestart={handleRestart}
          />
        )}
      </main>

      <footer style={{ padding: '2rem 0', textAlign: 'center', marginTop: '2rem' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
          八字命理反映先天趋势，城市选择仅为环境因素。个人努力仍是主导，建议结合现实条件综合决策。
        </p>
      </footer>
    </div>
  );
}

function mapDimensionToWuxing(dimension: string): Wuxing {
  const mapping: Record<string, Wuxing> = {
    'wood': '木',
    'fire': '火',
    'earth': '土',
    'metal': '金',
    'water': '水'
  };
  return mapping[dimension] || '木';
}

function BaziInput({ onSubmit }: { onSubmit: (year: number, month: number, day: number, hour: number) => void }) {
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [hour, setHour] = useState('12');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (year && month && day) {
      onSubmit(parseInt(year), parseInt(month), parseInt(day), parseInt(hour));
    }
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--primary)' }}>
        请输入您的出生信息
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
              出生年份
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="input-field"
              placeholder="如：1990"
              required
              min="1900"
              max="2100"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
              出生月份
            </label>
            <input
              type="number"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="input-field"
              placeholder="如：5"
              required
              min="1"
              max="12"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
              出生日期
            </label>
            <input
              type="number"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="input-field"
              placeholder="如：15"
              required
              min="1"
              max="31"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
              出生时辰（24小时制）
            </label>
            <select
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="input-field"
            >
              {Array.from({ length: 24 }, (_, i) => (
                <option key={i} value={i.toString()}>
                  {i.toString().padStart(2, '0')}:00
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          提交八字信息
        </button>
      </form>
      
      <p style={{ fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'center', marginTop: '1rem' }}>
        提示：时辰以23:00-01:00为子时，依次类推
      </p>
    </div>
  );
}

function PersonalityTest({ onSubmit, onBack }: { 
  onSubmit: (answers: Record<number, Answer>) => void;
  onBack: () => void;
}) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [showConfirm, setShowConfirm] = useState(false);

  const questions = ALL_QUESTIONS;
  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (answer: Answer) => {
    const newAnswers = { ...answers, [question.id]: answer };
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowConfirm(true);
    }
  };

  const handleConfirm = () => {
    onSubmit(answers);
  };

  if (showConfirm) {
    return (
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--primary)' }}>
          测试完成
        </h2>
        <p style={{ marginBottom: '2rem', color: 'var(--muted)' }}>
          您已完成所有50道题目，点击下方按钮查看您的城市推荐结果。
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button onClick={onBack} className="btn-secondary">
            返回修改
          </button>
          <button onClick={handleConfirm} className="btn-primary">
            查看结果
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
            第 {currentQuestion + 1} 题 / 共 {questions.length} 题
          </span>
          <span style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
            {Math.round(progress)}%
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ 
          padding: '1.5rem', 
          background: 'var(--accent)', 
          borderRadius: '8px',
          marginBottom: '1.5rem',
          opacity: 0.1
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--foreground)' }}>
            {getDimensionLabel(question.dimension)}
          </span>
        </div>
        
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '2rem', lineHeight: 1.6 }}>
          {question.text}
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem' }}>
          {[
            { value: 1, label: '非常不同意' },
            { value: 2, label: '不同意' },
            { value: 3, label: '一般' },
            { value: 4, label: '同意' },
            { value: 5, label: '非常同意' }
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(option.value as Answer)}
              className={`option-card ${answers[question.id] === option.value ? 'selected' : ''}`}
              style={{ padding: '0.75rem 0.5rem' }}
            >
              <div style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                {option.value}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                {option.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          className="btn-secondary"
          disabled={currentQuestion === 0}
          style={{ opacity: currentQuestion === 0 ? 0.5 : 1 }}
        >
          上一题
        </button>
        
        <button
          onClick={() => setShowConfirm(true)}
          className="btn-secondary"
        >
          直接提交
        </button>
      </div>
    </div>
  );
}

function getDimensionLabel(dimension: string): string {
  const labels: Record<string, string> = {
    'wood': '木性维度 · 生长决断',
    'fire': '火性维度 · 热情表达',
    'earth': '土性维度 · 稳定包容',
    'metal': '金属性维度 · 理性规则',
    'water': '水性维度 · 智慧流动'
  };
  return labels[dimension] || dimension;
}

function Results({ 
  baziChart, 
  personalityResult, 
  recommendations,
  onRestart 
}: { 
  baziChart: BaziChart;
  personalityResult: PersonalityTestResult;
  recommendations: CityRecommendation[];
  onRestart: () => void;
}) {
  return (
    <div>
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--primary)' }}>
          您的八字命盘
        </h2>
        
        <div className="bazi-display" style={{ marginBottom: '2rem' }}>
          <div className="bazi-pillar">
            <div className="bazi-character">{baziChart.year.stem}{baziChart.year.branch}</div>
            <div className="bazi-label">年柱</div>
          </div>
          <div className="bazi-pillar">
            <div className="bazi-character">{baziChart.month.stem}{baziChart.month.branch}</div>
            <div className="bazi-label">月柱</div>
          </div>
          <div className="bazi-pillar" style={{ border: '2px solid var(--primary)', borderRadius: '8px', background: 'rgba(139, 35, 35, 0.05)' }}>
            <div className="bazi-character">{baziChart.day.stem}{baziChart.day.branch}</div>
            <div className="bazi-label">日柱</div>
          </div>
          <div className="bazi-pillar">
            <div className="bazi-character">{baziChart.hour.stem}{baziChart.hour.branch}</div>
            <div className="bazi-label">时柱</div>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', textAlign: 'center' }}>
          <div style={{ padding: '1rem', background: 'var(--accent)', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>日主</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>
              {baziChart.dayMaster} ({baziChart.dayMasterWuxing})
            </div>
          </div>
          <div style={{ padding: '1rem', background: 'var(--accent)', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>格局</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>
              {baziChart.status}
            </div>
          </div>
          <div style={{ padding: '1rem', background: 'var(--accent)', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>喜用神</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>
              {baziChart.usefulGod.join(' · ')}
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--primary)' }}>
          您的性格特质
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { key: 'wood', label: '木性', icon: '🌱' },
            { key: 'fire', label: '火性', icon: '🔥' },
            { key: 'earth', label: '土性', icon: '🏔️' },
            { key: 'metal', label: '金属性', icon: '⚔️' },
            { key: 'water', label: '水性', icon: '💧' }
          ].map((item) => {
            const score = personalityResult[item.key as keyof PersonalityTestResult] as number;
            const maxScore = 50;
            const percentage = (score / maxScore) * 100;
            
            return (
              <div key={item.key} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                <div style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>{item.label}</div>
                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)' }}>
                  {score}分
                </div>
                <div className="progress-bar" style={{ marginTop: '0.5rem' }}>
                  <div className="progress-fill" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        
        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(139, 35, 35, 0.05)', borderRadius: '8px' }}>
          <div style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>主导性格</div>
          <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)' }}>
            {personalityResult.dominantElement}性 · 辅助 {personalityResult.secondaryElement}性
          </div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--primary)' }}>
          您的天命之城
        </h2>
        
        {recommendations.slice(0, 6).map((rec, index) => (
          <div key={rec.city.id} className="city-card" style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="city-rank">第 {index + 1} 名</div>
                <div className="city-name">{rec.city.name}</div>
                <div className="city-element">{rec.city.element} · {rec.city.region}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className={`tier-badge ${getTierClass(rec.tier)}`}>{rec.tier}</div>
                <div className="city-score">{rec.matchScore}分</div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', margin: '1rem 0', padding: '0.75rem', background: 'var(--accent)', borderRadius: '4px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>八字匹配</div>
                <div style={{ fontWeight: '600', color: 'var(--primary)' }}>{rec.baziScore}分</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>性格匹配</div>
                <div style={{ fontWeight: '600', color: 'var(--primary)' }}>{rec.personalityScore}分</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>九运加成</div>
                <div style={{ fontWeight: '600', color: rec.nineYunBonus > 0 ? 'var(--primary)' : 'var(--muted)' }}>
                  {rec.nineYunBonus > 0 ? '+' : ''}{rec.nineYunBonus}分
                </div>
              </div>
            </div>
            
            <p className="city-analysis">{rec.analysis}</p>
            
            <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {rec.city.features.slice(0, 3).map((feature) => (
                <span key={feature} style={{ 
                  fontSize: '0.75rem', 
                  padding: '0.25rem 0.5rem', 
                  background: 'var(--border)', 
                  borderRadius: '4px' 
                }}>
                  {feature}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button onClick={onRestart} className="btn-primary">
          重新测算
        </button>
      </div>
    </div>
  );
}

function getTierClass(tier: string): string {
  switch (tier) {
    case '天命之城':
      return 'tier-tianming';
    case '福地之选':
      return 'tier-fudi';
    case '潜龙之地':
      return 'tier-qunlong';
    default:
      return '';
  }
}
