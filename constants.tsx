
import React from 'react';
import { Shield, Target, Database, UserCheck, TrendingUp, PieChart, Zap, Clock } from 'lucide-react';

export const NAV_LINKS = [
  { name: '투자마블 시스템', href: '#system' },
  { name: 'AI 데이터 분석', href: '#ai' },
  { name: '성공 사례', href: '#success-stories' },
  { name: '밀착 관리 프로그램', href: '#program' },
];

export const FEATURES = [
  {
    icon: <Database className="w-8 h-8" />,
    title: '정밀 데이터 분석',
    desc: '당신의 현재 자산 구조를 150가지 지표로 정밀 분석합니다.'
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: '맞춤형 로드맵',
    desc: '단순한 수익률이 아닌, 목표 도달을 위한 최적의 경로를 설계합니다.'
  },
  {
    icon: <UserCheck className="w-8 h-8" />,
    title: '1:1 전담 코칭',
    desc: '전문 투자 코치가 당신의 멘탈과 포트폴리오를 밀착 관리합니다.'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: '리스크 컨트롤 시스템',
    desc: '녹아내리는 아이스크림(현금)을 단단한 자산으로 바꾸는 방어막입니다.'
  }
];

export const SUCCESS_METRICS = [
  { value: '32명', label: '현재 집중 관리 회원' },
  { value: '92.1%', label: '목표 달성률' },
  { value: '14.8%', label: '평균 자산 성장률' },
  { value: '24/7', label: '실시간 리스크 모니터링' }
];

export const SUCCESS_CASES = [
  {
    name: "김OO 회원님 (30대 직장인)",
    title: "2년 만에 월 200만 원 파이프라인 구축",
    desc: "단순 저축 위주의 구조에서 배당주와 소형 부동산 기반의 '단단한 구슬' 시스템으로 전환. 노동 소득 없이도 생활 가능한 1차 목표 달성.",
    tags: ["파이프라인", "직장인투자"]
  },
  {
    name: "박OO 회원님 (40대 자영업자)",
    title: "인플레이션 대비 자산 방어 및 15% 성장",
    desc: "현금 비중이 높았던 '녹아내리는 자산'을 금과 원자재, 미국 성장주로 분산. 하락장에서도 견고한 수익률 방어 성공.",
    tags: ["리스크관리", "자산방어"]
  },
  {
    name: "이OO 회원님 (50대 전문직)",
    title: "은퇴 전 순자산 목표 50억 로드맵 완성",
    desc: "막연했던 노후 계획을 AI 데이터 기반 정밀 로드맵으로 구체화. 매달 투자 비율 최적화를 통해 목표 달성 시기 3년 단축.",
    tags: ["로드맵", "은퇴준비"]
  }
];

export const PROGRAM_STEPS = [
  {
    icon: <Zap className="w-6 h-6 text-black" />,
    title: "01. 마블 진단",
    desc: "AI를 통한 자산 준비도 정밀 검사 및 문제점 도출"
  },
  {
    icon: <PieChart className="w-6 h-6 text-black" />,
    title: "02. 포트폴리오 최적화",
    desc: "개인별 성향과 목표에 맞춘 자산 재배치 전략 수립"
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-black" />,
    title: "03. 시스템 구축",
    desc: "실제 매수/매도 타이밍 가이드 및 파이프라인 세팅"
  },
  {
    icon: <Clock className="w-6 h-6 text-black" />,
    title: "04. 24/7 모니터링",
    desc: "시장 변화에 따른 전담 코치의 실시간 리스크 대응"
  }
];
