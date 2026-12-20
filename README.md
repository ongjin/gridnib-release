<h1 align="center"><img src="media/gridnib.png" alt="" width="40" align="center"> GridNib<br>무료 SQL 에디터</h1>

<p align="center">
  <strong>셀 하나 고치려고 매번 UPDATE 문을 쓰시나요?</strong><br>
  조회 결과에서 바로 고치세요. 커밋 전에 바뀐 셀만 모아 이전 값과 새 값을 보여드립니다.
</p>

<p align="center">
  PostgreSQL, MySQL, Oracle 등 SQL 연결 26개<br>
  <strong>저장 연결 무제한 · 가입과 결제 없이 계속 무료</strong>
</p>

<p align="center">
  <strong><a href="https://github.com/ongjin/gridnib-release/releases/latest">Windows x64 무료 다운로드</a></strong> ·
  <a href="https://grid-nib.zerry.co.kr/assets/demo-ko.mp4?v=0.15.0">▶ 22초 데모</a><br>
  <a href="https://grid-nib.zerry.co.kr/?lang=ko">홈페이지</a> ·
  <a href="README.en.md">English</a>
</p>

[![SQL 콘솔에서 releases 테이블을 조회하고 note 셀을 수정하는 화면. 클릭하면 22초 데모가 열립니다.](media/demo-ko.jpg)](https://grid-nib.zerry.co.kr/assets/demo-ko.mp4?v=0.15.0)

## 샘플에서 한 칸만 바꿔 보세요

[최신 릴리스](https://github.com/ongjin/gridnib-release/releases/latest)에서 이름이 `Windows-x64-Setup.exe`로 끝나는 파일을 설치하고 **샘플 열기**를 누르세요. 내 DB에 연결할 필요가 없습니다. 내장 SQLite 샘플은 연결을 닫으면 사라집니다.

1. `releases` 표에서 `id`가 `3`인 행의 `note` 셀을 더블클릭하세요. `안정화 릴리스`를 입력하고 Enter를 누릅니다.
2. **변경 검토**를 누르세요. 3번 행의 `note` 한 칸만 바뀌었는지 확인한 뒤 **변경 SQL 미리보기**에서 UPDATE 문과 입력값을 대조하세요.
3. **트랜잭션에 반영 → 롤백**을 눌러 보세요. 방금 고친 칸이 다시 `NULL`로 돌아옵니다.

![releases 테이블에서 id가 3인 행의 note가 NULL에서 안정화 릴리스로 바뀐 모습](media/shot-review-ko.png)

**[▶ 변경 검토부터 커밋까지 보기](https://grid-nib.zerry.co.kr/assets/demo-ko.mp4?v=0.15.0#t=13.969)**

## 내 DB에서도 여기까지 무료입니다

상업적 업무에서도 Free를 사용할 수 있습니다. **저장된 연결 → 연결 가져오기**에서 DataGrip의 `dataSources.xml`이나 DBeaver의 `data-sources.json`에 있는 PostgreSQL·MySQL·MariaDB 기본 주소를 가져올 수 있습니다. 비밀번호는 제외되며 TLS와 터널은 직접 설정합니다. [도구 비교 보기](https://grid-nib.zerry.co.kr/?lang=ko#compare)

**SQL 실행, 셀 편집, 커밋과 롤백**은 모두 Free에 포함됩니다. 테이블과 편집 가능한 쿼리 결과에서 직접 값을 고칠 수 있습니다.

- **주문에서 고객 정보 바로 열기** · `orders`의 외래 키 `customer_id`를 우클릭하고 **참조 행 열기**를 누르세요. 해당 고객이 새 탭에 열리고, 주문 탭에는 필터와 편집 중인 값이 그대로 남습니다.
- **다른 사람이 먼저 고친 값 보호하기** · 조회한 뒤 누군가 같은 행을 수정했다면 GridNib이 반영을 멈추고 바뀐 열을 알려줍니다.
- **운영 DB에서 실수 줄이기** · 운영 연결에서 데이터를 바꿀 때나 `WHERE` 없이 `UPDATE`·`DELETE`를 실행할 때 한 번 더 확인하도록 설정하세요.
- **오래 걸린 조회 결과 공유하기** · 쿼리를 다시 실행하지 않고 전체 결과를 CSV, JSON 또는 SQL INSERT로 저장하세요.

![관계도에서 orders를 선택하면 외래 키로 연결된 customers, order_items, payments가 강조됩니다.](media/shot-erd-ko.png)

**[GridNib 무료 다운로드](https://github.com/ongjin/gridnib-release/releases/latest)** · 설치 후 **새 연결**에서 내 DB를 열어 보세요. SSH와 AWS SSM 터널도 무료로 쓸 수 있습니다.

**JDBC 탭**에서 TiDB, YugabyteDB, SingleStore, Firebird, CUBRID, Vertica, Exasol, Informix, Ignite를 선택하세요. **Custom JDBC**에서는 직접 설치한 드라이버를 사용합니다. 셀 편집은 테이블의 키와 권한에 따라 달라집니다. Ignite의 **한 행 즉시 적용**은 롤백할 수 없습니다. [셀 편집 안내](https://grid-nib.zerry.co.kr/edit-cells.html?lang=ko)

## Free와 Pro 비교

| 이용권 | 한국 | 미국 | 이용 조건 |
| --- | --- | --- | --- |
| **Free** | **0원** | **$0** | **등록 불필요 · 기한 없음** |
| Pro 연간권 | 연 59,900원 | 연 $49 | 기기 1대 |
| Pro 평생권 | 1회 129,000원 | 1회 $99 | 2대 등록, 한 번에 1대 사용 |

Pro에서는 Redis, MongoDB, Elasticsearch 등 NoSQL 엔진 8개와 아래 도구를 추가로 쓸 수 있습니다.

### Pro로 주문 상태가 어긋난 원인 찾기

결제는 끝났는데 주문 화면에는 왜 아직 ‘대기’로 보일까요? Pro의 **반복 조회**에 주문번호 `A-1024`를 한 번 입력해 보세요. 데모에서는 SQL 주문과 Elasticsearch 문서가 모두 `paid`인데 Redis 캐시에만 `pending`이 남아 있습니다.

**[▶ Pro 도구 30초 데모](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4?v=0.15.0)** · [0:00 환경 비교](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4?v=0.15.0#t=0) · [0:14 반복 조회](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4?v=0.15.0#t=13.567) · [0:23 변경 이력](https://grid-nib.zerry.co.kr/assets/tools-ko.mp4?v=0.15.0#t=23.160)

<a href="https://grid-nib.zerry.co.kr/assets/tools-ko.mp4?v=0.15.0"><img src="media/tools-ko.jpg" width="560" alt="스테이징과 운영의 무료 배송 기준을 비교하는 화면. 클릭하면 Pro 도구 데모가 열립니다."></a>

- **스키마 비교** · 열린 SQL 연결에서 테이블의 열과 기본 키, 외래 키, 인덱스를 비교하세요.
- **환경 비교와 변경 이력** · 스테이징과 운영의 무료 배송 기준이 다른 행을 찾고, 수정한 셀의 이전 값과 새 값을 이 기기에서 확인하세요.
- **PostgreSQL 실행 계획 비교** · 인덱스를 추가하기 전과 후의 계획을 저장하고 [같은 주문 조회가 어떻게 달라졌는지](media/shot-plan-ko.png) 확인하세요.
- **[로컬 MCP](https://grid-nib.zerry.co.kr/mcp.html?lang=ko)** · AI 접근은 기본 차단됩니다. 0.13.0 이하에서 업데이트했다면 **설정 → AI 연결 (MCP) → 이 권한에 허용할 연결**에서 공유할 DB를 다시 선택하세요. AI가 여러 DB를 대조해 작성한 SQL은 직접 검토하고 실행합니다.

<details>
<summary>Pro 14일 무료 체험과 구매·등록 안내</summary>

[Pro 이용권 선택](https://grid-nib.zerry.co.kr/?lang=ko#pricing)에서 연간권에 결제수단을 등록하면 **14일 무료 체험**이 시작됩니다. 체험이 끝나면 매년 자동 결제되며, 체험 종료 전에 해지하면 청구되지 않습니다. 평생권은 무료 체험 없이 한 번만 결제합니다. 국가별 통화와 세금이 반영된 최종 금액은 Paddle 결제창에서 확인하세요.

이메일로 받은 코드와 구매 이메일을 **설정 → 라이선스**에 입력하세요. Windows에서 Pro를 등록하려면 TPM 2.0이 필요합니다. 결제수단 변경과 해지는 [구독 관리](https://grid-nib.zerry.co.kr/license.html?lang=ko#manage)에서 할 수 있습니다.

</details>

## 설치 및 지원

34개 프로필 중 31개에는 드라이버가 들어 있습니다. Db2와 Informix는 **드라이버 설치**에서 IBM 조건을 확인한 뒤 설치합니다. Vertica는 공급사 JAR를 **파일에서 설치**로 추가하세요.

**Windows 통합 인증**을 사용하는 SQL Server와 LocalDB는 Microsoft JDBC Driver 13.6.3의 `mssql-jdbc_auth-13.6.3.x64.dll`을 `%APPDATA%\dev.ongjin.gridnib\drivers`에 직접 넣어야 합니다. SQL Server 계정과 비밀번호로 연결할 때는 이 DLL이 필요 없습니다.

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
