# KAEC 데이터 수익화 시스템 아키텍처

## 📋 개요

KAEC는 사용자 개인정보를 판매하지 않으며, 익명화된 행동 데이터 기반의 맞춤형 콘텐츠 추천 및 스폰서 노출 구조로 수익을 창출합니다.

---

## 🎯 기본 원칙

1. **무료 접근**: 로그인 없이 핵심 콘텐츠 이용 가능
2. **개인정보 보호**: 이름, 연락처 등 개인정보 수익화 금지
3. **익명 데이터**: 모든 분석은 익명화된 행동 데이터로만 수행
4. **자연스러운 노출**: 광고처럼 보이지 않는 '추천·큐레이션' 형태

---

## 🗄️ 데이터베이스 스키마

### anonymous_sessions
익명 사용자 세션 관리
```sql
- session_id: TEXT (브라우저 생성 고유 ID)
- user_id: UUID (선택적 로그인 시 연결)
- preferred_difficulty: TEXT (선호 난이도)
- interest_categories: TEXT[] (관심 카테고리)
- last_seen_at: TIMESTAMP
```

### page_views
페이지 방문 추적
```sql
- session_id: TEXT
- page_path: TEXT
- page_title: TEXT
- referrer: TEXT
- created_at: TIMESTAMP
```

### content_interactions
콘텐츠 상호작용 추적
```sql
- session_id: TEXT
- content_type: TEXT ('video', 'news', 'article')
- content_id: UUID
- interaction_type: TEXT ('view', 'click', 'complete')
- dwell_time_seconds: INTEGER
```

### sponsored_content
스폰서 콘텐츠 관리
```sql
- title, description, image_url, link_url
- sponsor_name: TEXT
- is_active: BOOLEAN
- target_difficulty: TEXT[] (타겟 난이도)
- target_categories: TEXT[] (타겟 카테고리)
- min_views_required: INTEGER (프리미엄 타겟팅)
- min_dwell_time_seconds: INTEGER (프리미엄 타겟팅)
- display_label: TEXT (노출 라벨)
- impression_count, click_count: INTEGER
```

### sponsor_impressions
스폰서 콘텐츠 노출 추적
```sql
- session_id: TEXT
- sponsored_content_id: UUID
- impression_type: TEXT ('view', 'click')
```

---

## 💰 수익 구조

### 1. 맞춤형 스폰서 콘텐츠 (기본)
- 사용자 관심 분야/학습 단계에 따른 추천 카드 노출
- 표시: "이 단계의 사용자들이 함께 본 콘텐츠" / "추천 자료 (스폰서)"
- 배너 광고 형태 사용 금지

**타겟팅 기준:**
- `target_difficulty`: 사용자 선호 난이도 매칭
- `target_categories`: 관심 카테고리 매칭

### 2. 프리미엄 타겟 노출
특정 조건 충족 사용자에게만 노출
- `min_views_required`: 최소 콘텐츠 조회 수
- `min_dwell_time_seconds`: 최소 체류 시간

**예시 시나리오:**
- AI 입문 콘텐츠 3개 이상 조회한 사용자
- 총 체류 시간 300초(5분) 이상인 사용자

### 3. 기업용 인사이트 리포트
개인 식별 없는 통계 리포트 제공
- 인기 주제 TOP5
- 중도 이탈 지점 분석
- 관심 분야 분포
- 학습 단계별 사용자 분포

---

## 🔧 기술 구현

### 프론트엔드

#### useAnalytics Hook
```typescript
// 세션 ID 생성/조회
getSessionId(): string

// 페이지 뷰 추적 (자동)
usePageTracking(): void

// 콘텐츠 체류 시간 추적
useDwellTimeTracking(contentType, contentId): void

// 콘텐츠 상호작용 추적
trackContentInteraction(type, id, interaction, dwellTime): Promise

// 스폰서 노출 추적
trackSponsorImpression(contentId, type): Promise
```

#### useSponsoredContent Hook
```typescript
// 타겟팅된 스폰서 콘텐츠 조회
useSponsoredContent(limit): SponsoredContent[]

// 관리자용 전체 콘텐츠 조회
useAllSponsoredContent(): SponsoredContent[]
```

### UI 컴포넌트

#### SponsoredCard
- 스폰서 콘텐츠 카드 UI
- 자동 노출 추적
- 클릭 시 외부 링크 + 클릭 추적

#### SponsoredSection
- 스폰서 콘텐츠 섹션 래퍼
- 타겟팅 기반 자동 필터링

---

## 📊 리포트 생성 쿼리 예시

### 인기 콘텐츠 TOP 10
```sql
SELECT content_id, content_type, COUNT(*) as views
FROM content_interactions
WHERE interaction_type = 'view'
GROUP BY content_id, content_type
ORDER BY views DESC
LIMIT 10;
```

### 학습 단계별 분포
```sql
SELECT preferred_difficulty, COUNT(*) as users
FROM anonymous_sessions
WHERE preferred_difficulty IS NOT NULL
GROUP BY preferred_difficulty;
```

### 스폰서 콘텐츠 성과
```sql
SELECT 
  sc.title,
  sc.impression_count,
  sc.click_count,
  ROUND(sc.click_count::numeric / NULLIF(sc.impression_count, 0) * 100, 2) as ctr
FROM sponsored_content sc
WHERE sc.is_active = true
ORDER BY sc.impression_count DESC;
```

---

## 🔒 보안 및 프라이버시

### RLS 정책
- 익명 세션: 누구나 INSERT, 관리자만 SELECT
- 페이지뷰/상호작용: 누구나 INSERT, 관리자만 SELECT
- 스폰서 콘텐츠: 누구나 SELECT, 관리자만 관리

### 데이터 보호
- session_id는 브라우저에서 생성 (서버 미저장 개인정보)
- 선택적 로그인으로 user_id 연결 가능
- 90일 후 익명 데이터 자동 삭제 (향후 구현)

---

## 📍 UI/UX 가이드라인

1. **광고 느낌 최소화**: 배너 없이 카드 형태로만 노출
2. **투명성**: "스폰서" 라벨 명시 + 이유 툴팁 제공
3. **학습 흐름 유지**: 메인 콘텐츠 영역이 아닌 보조 영역에 배치
4. **신뢰 고지**: 푸터에 데이터 활용 정책 링크 포함

---

## 🚀 향후 확장

1. **A/B 테스트**: 스폰서 콘텐츠 노출 위치/형태 최적화
2. **ML 추천**: 협업 필터링 기반 콘텐츠 추천
3. **리포트 대시보드**: 관리자용 실시간 분석 UI
4. **데이터 내보내기**: CSV/PDF 리포트 생성
