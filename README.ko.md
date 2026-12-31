[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · **한국어** · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

# 멀티 에이전트 시대, Bandy 하나면 충분합니다.

**내 기기에서 로그인 없이 평생 무료로 사용할 수 있습니다. 기존 AI 구독을 그대로 쓰세요. Bandy는 수수료를 받지 않습니다.**

**[▶ 제품 데모 보기 (1분 46초, 한국어 자막)](https://www.bandyagents.com/demo/ko.html)**<br>
[공식 사이트](https://www.bandyagents.com/?lang=ko-KR) · [베타 다운로드](#다운로드) · [토론](https://github.com/BandyAgents/bandy/discussions) · [이슈 제보](https://github.com/BandyAgents/bandy/issues/new/choose)

Codex, Claude Code, Antigravity 등 20개 이상의 코딩 에이전트를 프로젝트 채팅에 모으세요. 스크린샷을 붙여 넣고 이미지를 읽을 수 있는 에이전트에게 문제를 찾아 달라고 해 보세요.

[20개 이상의 코딩 에이전트와 연동](https://www.bandyagents.com/?lang=ko-KR#agents)

<br>

## 주요 기능

### 01 프로젝트 가져오기

<img align="right" src="./assets/chapter-import.png" width="120" alt="클릭 한 번으로 모든 로컬 프로젝트에 채팅방을 만드세요." />

**클릭 한 번으로 모든 로컬 프로젝트에 채팅방을 만드세요.**

Bandy가 지원하는 코딩 도구의 로컬 대화 기록에서 가져올 수 있는 프로젝트를 찾아 모두 선택합니다. 선택 목록을 확인하고 한 번에 가져오면 프로젝트마다 채팅방이 생깁니다.

각 프로젝트 그룹에 참여할 에이전트를 고르고 작업마다 새 스레드를 시작하세요. 로컬 폴더에서 직접 프로젝트를 열 수도 있습니다.

### 02 검토와 수정

<img align="right" src="./assets/chapter-review.png" width="120" alt="수정이 끝나면 자동으로 다시 검토합니다." />

**수정이 끝나면 자동으로 다시 검토합니다.**

쿠폰을 적용했는데 ¥100 주문이 왜 ¥110으로 청구되었을까요? Antigravity에 읽기 전용 리뷰 권한을 주고 Codex에 수정을 배정하세요. 두 에이전트는 **하나의 공유된 독립 Git Worktree**에서 협업합니다.

Antigravity가 할인율 하한선 누락을 발견합니다. Codex가 최솟값을 0으로 설정하고 회귀 테스트를 추가해 8개 테스트가 모두 통과합니다. Bandy는 수정본을 다시 Antigravity에 보내 다시 검토하도록 합니다. Diff를 확인하고 패치를 병합하면 주문 금액은 ¥100으로 유지됩니다.

### 03 병렬 비교

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="프롬프트 하나로 두 가지 해법 비교." />

**프롬프트 하나로 두 가지 해법 비교.**

한 메시지에서 `@Codex`와 `@Antigravity`를 함께 호출하세요. 에이전트마다 **별도의 Git 작업 트리**를 사용해 같은 파일을 동시에 수정할 수 있습니다.

쿠폰 예시에서 두 버전 모두 자체 테스트를 통과했습니다. 같은 ¥100 주문에 −10% 할인을 적용해 보면 한쪽은 ¥100, 다른 쪽은 ¥110을 청구합니다. 각 제안의 **Diff 보기**로 원인을 확인한 뒤 **솔루션 채택**으로 원하는 버전을 병합하세요.

### 04 줄별 피드백

<img align="right" src="./assets/chapter-inline.png" width="120" alt="수정할 줄에 바로 의견을 남기세요." />

**수정할 줄에 바로 의견을 남기세요.**

수정하고 싶은 코드 줄에 메모를 남기세요. Bandy가 파일명, 줄 번호, 주변 Diff를 코드를 작성한 에이전트에 그대로 전달합니다.

Codex에게 기본 타임아웃을 30초에서 10초로 줄이고 쿠폰이 만료되는 정확한 시점을 테스트하도록 요청하세요. 패치를 수락한 뒤에는 임시 Worktree를 정리할 수 있으며, 롤백 미리보기에서 복원 가능한 파일과 보호되는 로컬 수정 사항을 확인할 수 있습니다.

### 05 승인과 인계

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="계획과 인계는 사용자가 직접 승인합니다." />

**계획과 인계는 사용자가 직접 승인합니다.**

Codex에게 상태 페이지 개선 계획을 요청해 두고 결제 프로젝트로 돌아가 작업하세요. macOS에서는 `⌘I`, Windows에서는 `Ctrl+I`를 눌러 여러 프로젝트의 대기 중인 결정으로 바로 이동할 수 있습니다.

받은 편지함에는 핸드오프 제안도 함께 모입니다. Antigravity에 읽기 전용 핸드오프를 승인해 수정된 결제 코드의 음수 할인과 쿠폰 만료 처리를 검증하게 하세요.

<br>

## 다운로드

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · Wave 5 · 테스트용**

이미지를 지원하는 에이전트에게 오류 화면이나 디자인 시안을 보내세요. 메시지당 최대 5장까지 첨부할 수 있고, 전송 전에는 미리 보기로, 전송 후에는 큰 화면으로 확인할 수 있습니다. 긴 답변을 읽기 편해졌고 코드 검토와 수정 과정도 개선했습니다.

두 Mac 버전 모두 Developer ID로 서명하고 Apple 공증을 받았습니다. Windows EXE는 서명되지 않아 SmartScreen 경고가 표시될 수 있습니다. Intel Mac과 Windows에서는 실기기 테스트를 하지 않았습니다. 시스템이 차단하면 설치를 중단하세요.

| 플랫폼 | 설치 파일 | 확인한 내용 |
| --- | --- | --- |
| macOS 13+ · Apple 칩 | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | Apple 칩이 탑재된 Mac에서 실행, 버전, Wave 5 기능과 로컬 이미지 메시지를 확인했습니다. |
| macOS 13+ · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | 아키텍처, 패키지 내용, 공증 티켓과 Gatekeeper를 확인했습니다. Intel Mac에서 직접 실행하지는 않았습니다. |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | 서명되지 않았습니다. 설치 파일을 풀어 x64 실행 파일과 네이티브 모듈을 확인했습니다. Windows에서 설치하거나 실행하지는 않았습니다. |

설치하기 전에 다운로드 파일의 SHA-256을 [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt)에서 같은 이름의 파일 값과 대조하세요. 값이 다르거나 출처를 확인할 수 없으면 설치를 중단하세요. [SHA-256 확인 방법](https://www.bandyagents.com/?lang=ko-KR#checksums) · [릴리스 노트 (中文 / English)](./release-notes/v0.3.0-beta.1.md)

사용할 코딩 도구에 로그인한 다음 Bandy에서 **새 프로젝트 그룹**을 선택하세요. **설정 → 언어**에서 10개 언어 중 하나를 선택하거나 시스템 설정을 따를 수 있습니다.

<br>

## 일곱 가지 질문으로 알아보는 Bandy

Bandy는 로컬에서 실행됩니다. 클라우드 모델을 사용할 때는 인터넷 연결이 필요하며, 사용 중인 AI 제공사의 요금 정책이 적용됩니다.

### 1. Bandy는 무엇인가요?

Bandy는 하나의 프로젝트 채팅에서 여러 코딩 에이전트와 협업할 수 있는 데스크톱 앱입니다. Codex, Claude Code, Antigravity를 포함해 20개 이상의 도구를 지원하며, 한 에이전트에 코드 작성을 맡기고 다른 에이전트에 리뷰를 요청할 수 있습니다.

### 2. 프로젝트를 처음부터 다시 설정해야 하나요?

대부분 그럴 필요가 없습니다. 먼저 코딩 도구에 로그인한 뒤 Bandy를 열고, 로컬 세션 기록에서 프로젝트를 선택해 클릭 한 번으로 프로젝트 그룹을 만드세요. 목록에 없는 프로젝트는 폴더를 직접 선택하면 됩니다.

### 3. Bandy는 터미널 전환을 어떻게 줄여 주나요?

Bandy는 리뷰 코멘트를 코드를 작성한 에이전트에 바로 전달합니다. 리뷰-수정 루프에서는 Antigravity가 패치를 리뷰하고 Codex가 수정하면, Bandy가 수정 결과를 다시 Antigravity에 보내 재확인합니다. 두 에이전트에 같은 작업을 독립적으로 맡겨 결과를 비교한 뒤 원하는 버전을 병합할 수도 있습니다.

### 4. 에이전트가 코드를 망가뜨렸을 때 되돌릴 수 있나요?

Git 체크포인트가 기록된 작업이라면 롤백 미리보기를 열 수 있습니다. 복원 가능한 파일과 보호되는 로컬 수정 사항이 목록으로 표시되므로 확인 후 실행할 수 있습니다.

먼저 읽기 전용 검토나 작업 계획을 요청할 수도 있습니다. 단계별 승인을 지원하는 도구의 기본값은 **자율**입니다. 엄격 검토, 균형, 완전 자동 중에서 선택할 수도 있습니다. 그 외 도구는 균형 모드에서 자체 승인 설정을 따릅니다.

### 5. 여러 프로젝트의 대기 중인 승인 요청은 어디서 확인하나요?

받은 편지함을 열면 모든 프로젝트의 승인 요청과 핸드오프 제안을 한곳에서 볼 수 있습니다. macOS는 `⌘I`, Windows는 `Ctrl+I`를 눌러 대기 중인 요청으로 즉시 이동하세요.

### 6. Bandy 계정이나 추가 구독이 필요한가요?

아니요. Bandy는 평생 무료이며 로그인이 필요 없고 수수료도 받지 않습니다. 기존 AI 구독이나 API 키를 그대로 사용하세요. 개별 코딩 도구는 자체 로그인이 필요할 수 있으며, 제공사의 요금과 사용량 제한이 그대로 적용됩니다.

### 7. 내 코드나 API 키가 컴퓨터 밖으로 전송되나요?

클라우드 모델을 이용할 때 코딩 도구가 프롬프트, 첨부 이미지와 관련 코드를 제공사에 보낼 수 있습니다. API 키를 사용하면 설정한 서비스에 인증하는 데 해당 키를 사용합니다.

Bandy는 프로젝트와 작업을 로컬에서 관리합니다. 채팅과 작업 결과는 로컬 SQLite 데이터베이스에 저장하고, 프로젝트별 파일은 `.agent-hub/`에 보관합니다.

<br>

## 로드맵

| 단계 | 기능 | 사용 예 |
| --- | --- | --- |
| W4 *(출시 · v0.2)* | **원탁 토론과 할당량** | 여러 에이전트와 논의하고 남은 할당량을 확인하세요. 요청 제한에 걸리면 대체 에이전트로 전환할 수 있습니다. |
| W5 *(출시 · v0.3)* | **이미지 첨부와 코드 검토** | 메시지마다 이미지를 최대 5장까지 붙여 넣거나 끌어 놓거나 선택하세요. 지원되는 에이전트는 검토와 수정 중에 원본을 다시 볼 수 있습니다. 긴 답변도 읽기 쉬워졌습니다. |
| W6 | **공유 메모리와 백그라운드 모니터링** | 프로젝트의 결정 사항을 저장하고 다음 에이전트에게 최근 진행 상황을 전달합니다. 원하면 백그라운드에서 준비한 초안도 받아 볼 수 있습니다. |
| W7 | **미리보기 및 승인 연동** | 페이지 요소를 선택해 수정을 요청하고, Feishu, DingTalk, Slack, Telegram에서 알림 수신과 작업 승인을 처리합니다. |
| W8 | **CLI 및 MCP** | 터미널이나 MCP 클라이언트에서 프로젝트 메모리를 검색하고 Diff를 리뷰하며 작업을 인계합니다. |
| W9 | **모바일 리모컨** | QR 코드로 휴대폰을 페어링해 실시간 출력을 확인하고 작업을 승인하거나 배정합니다. |
| W10 | **SSH 및 Linux** | SSH로 원격 머신에서 작업을 실행하고 로컬에서 변경 사항을 리뷰합니다. Linux용 Bandy도 지원합니다. |

향후 기능과 일정은 변경될 수 있습니다. 확정된 내용은 GitHub 릴리스에서 확인하세요. [GitHub Releases](https://github.com/BandyAgents/bandy/releases)

<br>

Bandy는 **BandyAgents**가 관리합니다. [BandyAgents/bandy](https://github.com/BandyAgents/bandy) · [@BandyAgents](https://x.com/BandyAgents)

Bandy 데스크톱 앱은 상업적 용도를 포함해 개인 컴퓨터에서 무료로 사용할 수 있습니다. 서드파티 AI 서비스의 요금과 사용량 제한은 각 제공사의 정책을 따릅니다.

[도움말 및 지원](https://www.bandyagents.com/support/?lang=ko-KR) · [보안 및 개인정보 보호](https://www.bandyagents.com/privacy/?lang=ko-KR) · [이슈 제보](https://github.com/BandyAgents/bandy/issues/new/choose) · [보안 문제 비공개 제보](./SECURITY.md) · [아이콘 출처 및 라이선스](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · **한국어** · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)
