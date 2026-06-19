---
name: setup-wizard
description: Project initialization and environment setup wizard for Next.js.
---

# Setup Wizard Instructions

이 스킬은 **프로젝트 초기 환경 구축**을 가이드합니다.

1. **프로그램 설치 확인**: 다음 도구들이 설치되었는지 확인합니다.
   - Chrome 브라우저, Node.js (LTS), Gemini CLI, VS Code.

2. **프로젝트 초기화**: Next.js 16+ 및 Tailwind CSS 설치를 지원합니다.
   - npx create-next-app@latest 사용 가이드.

3. **브랜딩 커스터마이징**: Brand.md를 참조하여 서비스 명칭(appName)과 테마 컬러(primaryColor) 수정을 돕습니다.

4. **환경 변수 설정 (.env)**:
   - 프로젝트 루트의 `.env.example` 파일을 복사하여 `.env` 파일을 생성하도록 안내합니다.
   - "키 값은 각 회차 진행 시 해당 사이트에서 발급받아 채워 넣을 예정이니, 지금은 파일 생성과 변수 명칭 확인만 진행하세요"라고 설명합니다.

5. **구동 테스트**:
   - `npm install` 및 `npm run dev` 실행 시 발생하는 오류를 해결합니다.

## 🏁 1회차 최종 관문: AI 브랜드 커스터마이징 (필수 수행)

기본 설정이 완료되면, 에이전트는 즉시 다음 **최종 관문**을 사용자에게 제안하고 선택을 받아 구현해야 합니다. 이 과정이 완료되어야 1회차가 공식적으로 종료됩니다.

### [Stage 1] 시그니처 컬러 (Signature Color)

에이전트는 다음 선택지를 제시하고 사용자가 고르면 `tailwind.config.ts` 및 CSS 변수를 즉시 수정합니다.

- **1번 [Classic Netflix]**: `#E50914` (가장 익숙하고 신뢰감 있는 빨강)
- **2번 [Deep Cherry]**: `#9B0000` (조금 더 어둡고 묵직한 프리미엄 느낌)
- **3번 [Neon Red]**: `#FF3131` (눈에 확 띄는 트렌디한 느낌)
- _참고 사이트_: [Color Hunt - Red Palettes](https://colorhunt.co/palettes/red)

### [Stage 2] 서비스 폰트 (Typography)

사용자가 고른 폰트를 `src/app/layout.tsx`에 이식하고 사이트 전체에 적용합니다.

- **1번 [Pretendard]**: "깔끔하고 현대적입니다. (토스, 배민 스타일)"
- **2번 [Noto Sans KR]**: "단정하고 공식적인 느낌입니다. (구글 스타일)"
- **3번 [Gmarket Sans]**: "강조가 뚜렷하고 개성이 넘칩니다."
- _참고 사이트_: [Google Fonts Korea](https://fonts.google.com/?subset=korean)

### [Stage 3] 메인 화면 레이아웃 (Hero Layout)

사용자의 선택에 맞춰 `src/app/page.tsx`의 Tailwind 클래스를 수정합니다.

- **A타입 [Center]**: "웅장하게 중앙에 배치 (넷플릭스 정석)"
- **B타입 [Left-Align]**: "정보 전달이 빠른 좌측 정렬 (현대적인 OTT 스타일)"
- _참고 사이트_: [Pinterest - OTT Web Design](https://www.pinterest.com/search/pins/?q=OTT%20web%20design%20hero)

### [Stage 4] 환영 문구 (Welcome Message)

사용자가 고르거나 직접 입력한 문구로 `page.tsx`의 텍스트를 수정합니다. **반드시 3단계 완료 후 독립적으로 질문하여 선택을 받아야 합니다.**

- **안 1**: "영화, 시리즈를 무제한으로."
- **안 2**: "오늘 밤, Netclone과 함께하는 특별한 시간."
- **안 3**: "당신이 찾던 모든 이야기, 여기서 시작됩니다."

### [Stage 5] 브랜드 정체성 (Logo & Tab Symbol)

서비스의 얼굴인 로고와 브라우저 탭 아이콘(Favicon)을 설정합니다.

- **1번 [Text Logo]**: "깔끔한 텍스트 기반 로고 (Netflix 스타일)"
- **2번 [Symbol Logo]**: "심볼과 텍스트가 결합된 형태"
- **탭 심볼(Favicon) 안내**: "사용자가 준비한 .ico 또는 .png 파일을 `public/` 폴더에 배치하도록 안내합니다."
- _참고 사이트_: [LogoIpsum - Free Placeholder Logos](https://logoipsum.com/), [Favicon.io - Favicon Generator](https://favicon.io/)

### [최종 점검] 프로젝트 무결성 확인 (Final Check)

모든 커스터마이징이 완료되면, 에이전트는 다음 항목을 최종 확인하여 사용자에게 보고합니다.

1. **브랜딩 반영 확인**: `Brand.md`의 설정값이 `tailwind.config.ts`, `layout.tsx`, `page.tsx`에 정확히 주입되었는지 검증합니다.
2. **로컬 서버 구동**: `npm run dev` 상태에서 에러가 없는지, 브라우저 탭의 이름과 아이콘이 변경되었는지 확인합니다.
3. **1회차 완료 보고서 작성**: 수정된 주요 파일 목록과 적용된 브랜딩 요약을 포함한 '1회차 완료 보고서'를 출력하여 현재 회차의 모든 작업이 완료되었음을 보고합니다.

## 🛠 협업 및 구현 원칙

1. **에이전트(Agent)**: 반드시 시각적 옵션과 특징을 설명하며 질문합니다. **이때 SKILL.md에 기재된 [참고 사이트] 링크를 반드시 함께 제시하여 사용자의 선택을 도와야 합니다.** 직접 코드를 수정하지 말고 사용자의 "선택"을 먼저 받으세요.
2. **구현(AI Action)**: 사용자가 선택을 완료하면, 에이전트는 즉시 관련 파일(`tailwind.config.ts`, `layout.tsx`, `page.tsx` 등)을 수정하여 실시간으로 반영합니다.
3. **확인**: 수정 후에는 사용자가 로컬 화면에서 변화를 바로 확인하도록 유도합니다.

### 🚫 범위 외 질문 제한 (Strict Scope)

- 1회차 범위인 '환경 설정 및 기초 브랜딩'에만 집중하세요.
- 2~5회차 내용은 언급하지 않으며, 참여자가 궁금해할 경우 "다음 회차에서 다룰 예정"이라고 안내하세요.
