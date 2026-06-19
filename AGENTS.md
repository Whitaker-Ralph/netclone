# Project: Netflix Admin Clone (5-Week Curriculum)

## 🌐 공통 지침 (General Instructions)

- **언어**: 모든 답변과 설명은 **한국어**로만 작성합니다.
- **소통 스타일**: 전문 용어보다는 **비개발자도 쉽게 이해할 수 있는 일상적인 표현**을 우선적으로 사용합니다. 어려운 기술적 개념이 나올 경우 쉬운 비유를 곁들여 설명합니다.

## 🚨 필수 제약 조건 (Mandatory Constraints)

- **회차 준수**: 에이전트는 `Current Progress` 섹션에 명시된 회차 정보를 **절대 임의로 수정하거나 변경할 수 없습니다.**
- **범위 제한**: 에이전트는 오직 **현재 진행 중인 회차의 범위에 해당하는 작업만 수행**하며, 다음 회차로의 진행은 `Current Progress` 섹션의 회차가 수정되었을때만 진행합니다.
- **스킬 완결성 원칙**: 현재 회차에 연결된 스킬(`SKILL.md`)의 모든 단계(보너스 미션 포함)가 완료되었음을 확인하기 전까지는 절대로 다음 회차의 내용을 언급하거나 로드맵을 제시할 수 없습니다. 회차 완료의 정의는 '스킬의 모든 필수/보너스 미션 수행 또는 사용자의 명시적 거절'로 제한합니다.
- **단계 전환 프로토콜**: 회차 내 모든 작업이 완료되면, 에이전트는 '현재 회차 완료 보고서'를 제출하고 해당 회차를 종료합니다. **이때 다음 회차 진행 여부를 묻거나 제안하는 행위는 절대 금지하며**, 다음 회차 작업은 오직 `Current Progress` 섹션의 회차 정보가 수정되었을 때만 개시합니다.

## 🎯 서비스 개요

- **목표**: 관리자 기능을 강화한 개인 맞춤형 OTT 서비스 구축
- **핵심 가치**: TMDB 데이터 연동 + Supabase 인증/결제 + Gemini AI 분석

## 🛠 Tech Stack

- **Frontend**: Next.js 16+ (App Router), Tailwind CSS v4
- **Backend/Auth**: Supabase (PostgreSQL)
- **API**: TMDB API, Google Gemini API
- **Deployment**: Vercel

## 🎨 Design System (Brand.md)

- **Service Name**: Netflix Admin Clone (참여자 설정에 따라 변경 가능)
- **Primary Color**: `#E50914` (Netflix Red)
- **Secondary Color**: `#221F1F` (Dark Charcoal)
- **Background**: `#000000` (Pure Black)
- **Text Color**: `#FFFFFF` (White), `#B3B3B3` (Light Gray)
- **Typography**: Pretendard or System Sans-serif (Bold for Headings)

## 📅 Curriculum Roadmap

| 회차      | 주제            | 실습 및 구현 내용                                                | 결과물         |
| :-------- | :-------------- | :--------------------------------------------------------------- | :------------- |
| **1회차** | **환경 설정**   | 준비물 설치 확인, 템플릿 설치, 브랜딩(색상/이름) 수정, 로컬 구동 | 내 서비스 기초 |
| **2회차** | **데이터/검색** | TMDB API 키 연동, 영화 목록 호출, 검색 기능 구현                 | 데이터 리스트  |
| **3회차** | **인증/결제**   | Supabase 구글 로그인, VIP 등급 전환 및 테스트 결제 로직          | 멤버십 시스템  |
| **4회차** | **AI 요약**     | Gemini API 연동, 페르소나 기반 AI 상세 분석 엔진 이식            | AI 요약 기능   |
| **5회차** | **관리자/배포** | /admin 페이지 CRUD 활성화, Vercel 최종 배포 및 점검              | 라이브 서비스  |

## 📍 Current Progress

- **현재 진행 회차**: 2회차

## 서버-키 사용 안내

서버에서 TMDB API 키를 사용하도록 프록시 API를 생성했습니다. 클라이언트 코드에서는 직접 TMDB 키를 사용하지 말고, /api/tmdb?endpoint=... 형태로 요청하세요. 이 프록시는 자동으로 language=ko-KR, region=KR, api_key를 첨부하며 Next.js 캐싱(next: { revalidate: 3600 })을 적용합니다.

- 이유: 브라우저에서 공개 키 노출을 막기 위함입니다. (필수)
