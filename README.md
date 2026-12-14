<h1 align="center"><img src="media/gridnib.png" alt="" width="40" align="center"> GridNib</h1>

<p align="center">
  <strong>쿼리 결과를 표에서 고치고, 바뀐 셀만 확인한 뒤 커밋하세요.</strong><br>
  25개 SQL·NoSQL 엔진을 한 화면에서 다루는 데스크톱 DB 에디터
</p>

<p align="center">
  <strong><a href="https://github.com/ongjin/gridnib-release/releases/latest">Windows x64 다운로드</a></strong> ·
  <a href="https://grid-nib.zerry.co.kr/assets/demo-ko.mp4">▶ 21초 데모</a> ·
  <a href="https://grid-nib.zerry.co.kr/?lang=ko#pricing">Pro 무료 체험</a> ·
  <a href="https://grid-nib.zerry.co.kr/?lang=ko">홈페이지</a> ·
  <a href="README.en.md">English</a>
</p>

[![SQL 콘솔에서 releases 테이블을 조회하고 note 셀을 수정하는 화면. 클릭하면 21초 데모가 열립니다.](media/demo-ko.jpg)](https://grid-nib.zerry.co.kr/assets/demo-ko.mp4)

## 첫 커밋은 샘플 DB에서

설치 후 **샘플 열기**를 누르면 내장 SQLite 데이터베이스가 열립니다. 연결 정보나 계정 없이 바로 편집해 보세요.

1. `releases` 테이블에서 `id`가 `3`인 행의 `note` 셀을 더블클릭하세요. `안정화 릴리스`를 입력하고 Enter를 누릅니다.
2. **변경 검토**를 누르면 어느 행의 어떤 값이 바뀌었는지 한눈에 보입니다.
3. **트랜잭션에 반영**을 누른 뒤 커밋하거나 롤백하세요. 샘플 데이터는 연결을 닫으면 사라집니다.

![releases 테이블에서 id가 3인 행의 note가 NULL에서 안정화 릴리스로 바뀐 모습](media/shot-review-ko.png)

## 내 SQL 데이터베이스에서도 무료로

- **연결** · PostgreSQL, MySQL, MariaDB, Oracle 등 SQL 연결을 개수 제한 없이 저장하세요. SSH와 AWS SSM 터널은 연결을 닫을 때 함께 정리됩니다.
- **조회** · 테이블과 열 이름을 자동완성하고, [관계도에서 외래 키를 따라](media/shot-erd-ko.png) 관련 테이블을 찾으세요. 실행 계획에서 인덱스 사용 여부도 확인할 수 있습니다.
- **편집** · 테이블과 편집 가능한 쿼리 결과에서 셀을 수정하세요. 탭을 오가도 각 탭의 변경 사항이 남아 있습니다.
- **내보내기** · 쿼리를 다시 실행하지 않고 결과를 CSV, JSON, SQL INSERT로 저장하세요.

## GridNib Pro로 주문 상태 추적하기

결제는 끝났는데 주문 화면에는 왜 아직 ‘대기’로 보일까요? Pro의 **반복 조회**에 주문번호 `A-1024`를 한 번 입력해 보세요. 데모에서는 SQL 주문과 Elasticsearch 문서가 모두 `paid`인데 Redis 캐시에만 `pending`이 남아 있습니다.

**[▶ Pro 도구 28초 데모](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4)** · [0:00 환경 비교](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4#t=0) · [0:12 반복 조회](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4#t=12) · [0:22 변경 이력](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4#t=22)

[![스테이징과 운영의 무료 배송 기준을 비교하는 화면. 클릭하면 Pro 도구 데모가 열립니다.](media/tools-ko.jpg)](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4)

- **환경 비교와 변경 이력** · 스테이징과 운영의 무료 배송 기준이 다른 행을 찾고, 수정한 셀의 이전 값과 새 값을 이 기기에서 확인하세요.
- **PostgreSQL 실행 계획 비교** · 인덱스를 추가하기 전과 후의 계획을 저장하고 [같은 주문 조회가 어떻게 달라졌는지](media/shot-plan-ko.png) 확인하세요.
- **[로컬 MCP](https://grid-nib.zerry.co.kr/mcp.html?lang=ko)** · AI 클라이언트마다 읽을 수 있는 연결을 선택하세요. AI가 여러 DB를 대조해 작성한 SQL은 직접 검토하고 실행합니다.

## [Pro 이용권 선택](https://grid-nib.zerry.co.kr/?lang=ko#pricing)

| 이용권 | 한국 | 미국 | 등록 기기 |
| --- | --- | --- | --- |
| 연간권 | 연 59,900원 | 연 $49 | 1대 |
| 평생권 | 1회 129,000원 | 1회 $99 | 2대 중 한 번에 1대 사용 |

연간권은 결제수단을 등록하면 **14일 무료 체험**이 시작됩니다. 체험이 끝나면 매년 자동 결제되며, 체험 종료 전에 해지하면 청구되지 않습니다. 평생권은 무료 체험 없이 한 번만 결제합니다. 국가별 통화와 세금이 반영된 최종 금액은 Paddle 결제창에서 확인하세요.

이메일로 받은 코드와 구매 이메일을 **설정 → 라이선스**에 입력하세요. Windows에서 Pro를 등록하려면 TPM 2.0이 필요합니다. 결제수단 변경과 해지는 [구독 관리](https://grid-nib.zerry.co.kr/license.html?lang=ko#manage)에서 할 수 있습니다.

## 설치 및 지원

[최신 설치 파일과 SHA-256](https://github.com/ongjin/gridnib-release/releases/latest) · [버전별 릴리스 노트](https://github.com/ongjin/gridnib-release/releases) · [macOS 배포 상태](https://grid-nib.zerry.co.kr/?lang=ko#download)

<details>
<summary>SSH 서버의 SQLite 파일을 읽기 전용으로 열려면</summary>

서버에는 POSIX 셸과 Java 21 이상이 필요합니다. [Releases](https://github.com/ongjin/gridnib-release/releases)에서 앱과 같은 버전의 `GridNib-<버전>-SQLite-SSH-worker.tar.gz`를 받아 `SHA256SUMS.txt`와 대조하세요. 파일 이름을 `sqlite-worker.tar.gz`로 바꿔 서버로 옮긴 뒤 SSH 접속 계정으로 다음 명령을 실행하세요.

```sh
mkdir -p "$HOME/.local/share/gridnib"
tar -xzf sqlite-worker.tar.gz -C "$HOME/.local/share/gridnib"
```

GridNib의 SQLite 연결에서 **SSH 원격 파일 (읽기 전용)**을 선택하고 SSH 호스트와 서버에 있는 DB 파일의 절대 경로를 입력합니다.

</details>

[기능 제안·버그 신고](https://github.com/ongjin/gridnib-release/issues) · [구매·환불 문의](mailto:me@zerry.co.kr) · [이용약관](https://grid-nib.zerry.co.kr/terms.html?lang=ko) · [환불 규정](https://grid-nib.zerry.co.kr/refund.html?lang=ko) · [개인정보 처리 안내](https://grid-nib.zerry.co.kr/privacy.html?lang=ko)
