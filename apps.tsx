
import React, { useState, useEffect } from 'react';
import { NAV_LINKS, FEATURES, SUCCESS_METRICS, SUCCESS_CASES, PROGRAM_STEPS } from './constants';
import QuizModal from './components/QuizModal';
import ApplyModal from './components/ApplyModal';
import { AppraisalResult } from './types';
import { BarChart3, ChevronRight, Building2, BrainCircuit, Quote, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { sendLeadToAdmin } from './services/googleSheetService';

const App: React.FC = () => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [result, setResult] = useState<AppraisalResult | null>(null);

  // 하단 인라인 상담 폼 상태
  const [inlineForm, setInlineForm] = useState({ name: '', phone: '' });
  const [isInlineSubmitting, setIsInlineSubmitting] = useState(false);

  useEffect(() => {
    // API KEY 설정 확인을 위한 디버깅용 (배포 후 확인 가능)
    if (!process.env.API_KEY) {
      console.warn('⚠️ API_KEY가 설정되지 않았습니다. Vercel 환경 변수를 확인하세요.');
    }

    const timer = setTimeout(() => {
      if (!result) setIsQuizOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, [result]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, 
        behavior: 'smooth'
      });
    }
  };

  const handleInlineSubmit = async () => {
    if (!inlineForm.name.trim() || !inlineForm.phone.trim()) {
      alert('성함과 연락처를 모두 정확히 입력해주세요.');
      return;
    }
    
    setIsInlineSubmitting(true);
    const success = await sendLeadToAdmin({
      name: inlineForm.name,
      phone: inlineForm.phone,
      type: '상담신청'
    });
    
    if (success) {
      alert(`${inlineForm.name}님, 상담 예약이 접수되었습니다.\n담당 코치가 곧 연락드리겠습니다!`);
      setInlineForm({ name: '', phone: '' });
    } else {
      alert('전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    }
    setIsInlineSubmitting(false);
  };

  return (
    <div className="min-h-screen font-sans bg-white overflow-x-hidden text-black selection:bg-[#58EBDD] selection:text-black">
      {/* Header */}
      <nav className="fixed w-full z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-12 h-12 bg-[#58EBDD] rounded-full flex items-center justify-center shadow-lg shadow-[#58EBDD]/20">
              <Building2 className="w-7 h-7 text-black" />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-xl font-black tracking-tighter text-black uppercase">투자마블</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400">INVESTMARBLES</span>
            </div>
          </div>
          <div className="hidden md:flex gap-8">
            {NAV_LINKS.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-bold text-gray-600 hover:text-black transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
          </div>
          <button 
            onClick={() => setIsApplyOpen(true)}
            className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#58EBDD] hover:text-black transition-all shadow-md"
          >
            상담 신청하기
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block px-4 py-1 rounded-full bg-[#58EBDD]/10 text-black text-xs font-black mb-6 tracking-widest uppercase border border-[#58EBDD]/20">
            KOREA PREMIUM ASSET MANAGEMENT
          </span>
          <h1 className="text-6xl md:text-9xl font-black text-black mb-10 leading-[0.9] tracking-tighter">
            당신의 자산은<br />
            <span className="bg-[#58EBDD] px-6">녹고 있습니까?</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 mb-14 max-w-3xl mx-auto leading-relaxed font-medium">
            엄선된 소수 정예에게만 제공되는 1:1 밀착 관리 서비스.<br />
            데이터가 증명하는 최상위 1%의 자산 관리 시스템을 경험하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setIsQuizOpen(true)}
              className="px-12 py-7 bg-black text-white rounded-full text-2xl font-black hover:bg-[#58EBDD] hover:text-black transition-all shadow-2xl shadow-black/10 flex items-center justify-center gap-2 group"
            >
              내 자산 진단하기 <ChevronRight className="w-7 h-7 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Result Display (if available) */}
      {result && (
        <section className="py-24 bg-gray-50 scroll-mt-20" id="result-view">
          <div className="max-w-5xl mx-auto px-4">
            <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
              <div className="bg-[#58EBDD] p-12 text-center text-black">
                <h2 className="text-sm font-black opacity-60 mb-4 tracking-[0.3em] uppercase">진단 결과 보고서</h2>
                <div className="text-5xl md:text-7xl font-black leading-tight tracking-tighter">투자 등급: {result.grade}</div>
              </div>
              <div className="p-10 md:p-16">
                <div className="grid md:grid-cols-2 gap-16 mb-16">
                  <div className="flex flex-col">
                    <BarChart3 className="w-14 h-14 text-black mb-6" />
                    <h3 className="text-3xl font-black mb-8 border-b-4 border-[#58EBDD] pb-2 inline-block w-fit">투자 준비도 분석</h3>
                    <div className="text-gray-800 leading-relaxed whitespace-pre-wrap text-lg font-medium">
                      {result.analysis}
                    </div>
                  </div>
                  <div className="bg-black p-10 rounded-[32px] h-fit sticky top-28 shadow-xl">
                    <h4 className="font-black text-[#58EBDD] text-2xl mb-8 uppercase tracking-tight">마블 솔루션 가이드</h4>
                    <p className="text-gray-300 italic mb-10 text-xl font-medium leading-relaxed">"{result.recommendation}"</p>
                    <div className="space-y-6">
                      {[
                        "현재 자산의 현금 비중 30% 축소 권고",
                        "부동산/원자재 기반 실물 자산 확대",
                        "월 배당형 파이프라인 추가 구축 필요"
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-4 text-base font-bold text-white">
                          <div className="w-3 h-3 rounded-full bg-[#58EBDD] mt-2 shrink-0"></div>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-16 text-center">
                  <h3 className="text-3xl font-black mb-10 text-black tracking-tight">상위 1% 자산 시스템을 위한 컨설팅</h3>
                  <div className="bg-[#58EBDD] rounded-[40px] p-10 md:p-14 shadow-inner inline-block w-full text-center">
                    <p className="text-black font-black text-2xl mb-10">투자마블이 직접 상담해 드립니다.</p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                      <input 
                        type="text" 
                        placeholder="이름" 
                        value={inlineForm.name}
                        onChange={(e) => setInlineForm({...inlineForm, name: e.target.value})}
                        className="px-8 py-5 rounded-2xl bg-white border-none focus:ring-4 focus:ring-black outline-none w-full md:w-56 font-bold placeholder:text-gray-400" 
                      />
                      <input 
                        type="tel" 
                        placeholder="연락처" 
                        value={inlineForm.phone}
                        onChange={(e) => setInlineForm({...inlineForm, phone: e.target.value})}
                        className="px-8 py-5 rounded-2xl bg-white border-none focus:ring-4 focus:ring-black outline-none w-full md:w-72 font-bold placeholder:text-gray-400" 
                      />
                      <button 
                        onClick={handleInlineSubmit}
                        disabled={isInlineSubmitting}
                        className="px-12 py-5 bg-black text-white rounded-2xl font-black hover:bg-white hover:text-black transition-all text-xl shadow-2xl disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {isInlineSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                        상담 예약 신청
                      </button>
                    </div>
                    <p className="mt-8 text-xs font-black text-black/40 tracking-widest uppercase">신청 즉시 마블 프리미엄 리포트 샘플을 발송해 드립니다.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* #system Section */}
      <section className="py-40 px-4 bg-gray-50" id="system">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-black mb-8 leading-tight tracking-tighter">
                당신의 투자를 한 판의<br />
                <span className="text-[#58EBDD] bg-black px-3">마블 게임</span>처럼 체계적으로
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed font-medium">
                운에 맡기는 투자의 시대는 끝났습니다. 투자마블 시스템은 당신의 자산을 보드판 위의 말처럼 명확한 위치와 목적에 따라 배치합니다.
              </p>
              <div className="space-y-6">
                {FEATURES.map((f, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="w-12 h-12 bg-[#58EBDD] rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                      {React.cloneElement(f.icon as React.ReactElement<any>, { className: "w-6 h-6 text-black" })}
                    </div>
                    <div>
                      <h4 className="text-xl font-black mb-1">{f.title}</h4>
                      <p className="text-gray-500 font-medium">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-black rounded-[60px] p-12 flex flex-col justify-between shadow-2xl">
                <div className="flex justify-between items-start">
                  <div className="w-16 h-16 bg-[#58EBDD] rounded-full animate-bounce"></div>
                  <div className="text-[#58EBDD] font-black text-6xl tracking-tighter italic">SYSTEM</div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#58EBDD] w-[85%]"></div>
                  </div>
                  <div className="h-4 w-[70%] bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#58EBDD] w-[60%]"></div>
                  </div>
                  <p className="text-white text-sm font-bold opacity-40 pt-4">OPTIMIZING ASSET ALLOCATION...</p>
                </div>
                <div className="text-white font-black text-2xl">투자마블 코칭 시스템 v4.0</div>
              </div>
              <div className="absolute -bottom-10 -left-10 bg-[#58EBDD] p-8 rounded-3xl shadow-xl max-w-xs border-4 border-white">
                <p className="text-black font-black text-lg">"단순한 분산이 아닌, 연결된 시스템을 만듭니다."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* #ai Section */}
      <section className="py-40 px-4 bg-black text-white" id="ai">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <BrainCircuit className="w-16 h-16 text-[#58EBDD] mb-6" />
            <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter">AI 데이터 정밀 분석</h2>
            <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
              투자마블의 독자적인 AI 엔진은 시장의 거시 지표부터 당신의 자산 데이터까지<br />
              150여 가지 데이터를 실시간으로 크로스 체크하여 최적의 의사결정을 지원합니다.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { label: "실시간 리스크 감지", value: "0.02s", desc: "시장의 급격한 변동성을 밀리초 단위로 감지하여 보호 전략 즉시 실행" },
              { label: "자산 매칭 정확도", value: "98.7%", desc: "자산군 추천의 정밀도" },
              { label: "분석 데이터 포인트", value: "150+", desc: "글로벌 지표를 아우르는 방대한 데이터 분석" }
            ].map((item, i) => (
              <div key={i} className="p-10 rounded-[40px] bg-gray-900 border border-gray-800 hover:border-[#58EBDD] transition-all group">
                <div className="text-4xl font-black text-[#58EBDD] mb-4 tracking-tighter">{item.value}</div>
                <h4 className="text-2xl font-black mb-6">{item.label}</h4>
                <p className="text-gray-400 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #success Section */}
      <section className="py-40 px-4 bg-white" id="success-stories">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black mb-6 tracking-tighter">성공 사례</h2>
            <p className="text-xl text-gray-500 font-medium italic">이미 많은 회원들이 투자마블과 함께 '단단한 구슬'을 쌓고 있습니다.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-10">
            {SUCCESS_CASES.map((item, i) => (
              <div key={i} className="flex flex-col p-10 rounded-[40px] bg-gray-50 border border-gray-100 relative group">
                <Quote className="w-12 h-12 text-[#58EBDD] absolute -top-6 left-10 opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="flex gap-2 mb-6 mt-4">
                  {item.tags.map(t => <span key={t} className="text-[10px] font-black bg-black text-white px-3 py-1 rounded-full">{t}</span>)}
                </div>
                <h4 className="text-2xl font-black mb-6 leading-tight">{item.title}</h4>
                <p className="text-gray-600 font-medium leading-relaxed mb-10 flex-grow">"{item.desc}"</p>
                <div className="pt-6 border-t border-gray-200">
                  <p className="font-black text-black">{item.name}</p>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Investment Marble Member</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #program Section */}
      <section className="py-40 px-4 bg-gray-50" id="program">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <div className="space-y-8">
                {PROGRAM_STEPS.map((step, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="w-16 h-16 rounded-2xl bg-white border-2 border-gray-100 flex items-center justify-center shrink-0 group-hover:border-[#58EBDD] group-hover:bg-[#58EBDD] transition-all shadow-sm">
                      {step.icon}
                    </div>
                    <div>
                      <h4 className="text-2xl font-black mb-2">{step.title}</h4>
                      <p className="text-gray-500 font-medium leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setIsApplyOpen(true)}
                className="mt-16 w-full lg:w-fit px-12 py-6 bg-black text-white rounded-2xl font-black text-xl hover:bg-[#58EBDD] hover:text-black transition-all flex items-center justify-center gap-3"
              >
                관리 프로그램 신청하기 <ArrowRight className="w-6 h-6" />
              </button>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-5xl font-black mb-8 leading-tight tracking-tighter">
                당신을 위한<br />
                <span className="text-[#58EBDD] bg-black px-3">밀착 관리</span>의 힘
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed font-medium">
                우리는 수많은 회원을 받지 않습니다. 오직 한정된 회원에게만 집중하여, 한 분 한 분의 자산이 단단해질 때까지 끝까지 동행합니다.
              </p>
              <div className="bg-white p-10 rounded-[40px] shadow-xl space-y-6 border border-gray-100">
                <div className="flex items-center gap-4 text-lg font-black">
                  <CheckCircle2 className="w-7 h-7 text-[#58EBDD]" /> 24시간 실시간 질문 및 피드백
                </div>
                <div className="flex items-center gap-4 text-lg font-black">
                  <CheckCircle2 className="w-7 h-7 text-[#58EBDD]" /> 매월 자산 정밀 진단 리포트 발행
                </div>
                <div className="flex items-center gap-4 text-lg font-black">
                  <CheckCircle2 className="w-7 h-7 text-[#58EBDD]" /> 상위 1% 프라이빗 투자 세미나 초대
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-24 bg-black text-white overflow-hidden relative" id="success">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center relative z-10">
          {SUCCESS_METRICS.map((metric, i) => (
            <div key={i}>
              <div className="text-5xl md:text-6xl font-black text-[#58EBDD] mb-3 tracking-tighter">{metric.value}</div>
              <div className="text-gray-500 font-black uppercase tracking-[0.2em] text-xs">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-gray-100 px-4 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 bg-[#58EBDD] rounded-full flex items-center justify-center text-black font-black">M</div>
            <span className="font-black text-2xl text-black tracking-tighter uppercase">투자마블</span>
          </div>
          <p className="text-gray-400 text-sm font-bold">© 2025 INVESTMENT MARBLES. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 text-xs font-black text-gray-500 uppercase tracking-widest">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-black transition-colors">이용약관</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-black transition-colors">개인정보처리방침</a>
          </div>
        </div>
      </footer>

      {/* Quiz Modal */}
      <QuizModal 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
        onComplete={(res) => {
          setResult(res);
          setIsQuizOpen(false);
          setTimeout(() => {
            const el = document.getElementById('result-view');
            el?.scrollIntoView({ behavior: 'smooth' });
          }, 300);
        }}
      />

      {/* Apply Modal */}
      <ApplyModal 
        isOpen={isApplyOpen} 
        onClose={() => setIsApplyOpen(false)} 
      />
    </div>
  );
};

export default App;