# GridNib 공개 배포 저장소

[GridNib 공식 홈페이지](https://grid-nib.zerry.co.kr/)에서 제품과 [플랫폼별 설치본 배포 상태](https://grid-nib.zerry.co.kr/#download)를 확인하세요. Windows x64 설치 파일, SSH 서버용 SQLite 작업자와 SHA-256 체크섬은 [최신 릴리스](https://github.com/ongjin/gridnib-release/releases/latest)에서 받을 수 있습니다. [이용권 및 구매 안내](https://grid-nib.zerry.co.kr/license.html) · [개인정보 처리 안내](https://grid-nib.zerry.co.kr/privacy.html)

Free는 SQL 연결 무제한 저장, 콘솔, 테이블 탐색, SSH·AWS SSM, SQLite 샘플의 그리드 편집을 제공합니다. Editor(월 2,900원)는 실제 SQL DB의 그리드 편집을 추가합니다. Pro(월 4,900원 또는 평생 1회 99,000원)는 Editor 기능에 NoSQL, 환경 비교, 반복 조회, PostgreSQL 실행 계획 저장·비교, 로컬 변경 이력과 로컬 MCP를 더합니다. 반복 조회에서는 주문번호 하나로 SQL 행, Redis 값, Elasticsearch·OpenSearch 문서를 함께 확인할 수 있습니다. AI 클라이언트는 사용자가 허용한 연결의 구조와 데이터를 조회하고 지원 SQL 엔진의 예상 실행 계획을 읽을 수 있습니다. AI 이용료는 사용자의 AI 서비스 요금제에 따릅니다.

새 설치본과 SHA-256은 플랫폼별 검증을 마친 뒤 버전별 GitHub Release에 첨부합니다. 공개된 파일의 다운로드 주소를 확인한 뒤 공식 홈페이지에 연결하며, 준비 중인 플랫폼은 배포 상태만 표시합니다.

## 0.10.0에서 달라진 점

- **연결마다 쿼리 콘솔 여러 개.** 탭 줄 끝의 **+**나 `Ctrl+T`로 새 콘솔을 엽니다. 콘솔마다 SQL, 결과와 아직 적용하지 않은 편집을 따로 유지하고, 닫은 콘솔은 `Ctrl+Shift+T`로 SQL과 함께 다시 엽니다. 모든 콘솔은 그 연결의 DB 세션 하나를 함께 쓰므로 한 콘솔에서 시작한 트랜잭션은 다른 콘솔에도 적용됩니다.
- **콘솔에서 바꾼 데이터 반영.** 콘솔에서 데이터를 바꾸는 문장을 실행한 뒤 먼저 열어 둔 테이블 탭으로 돌아가면 표를 다시 읽습니다. 편집 중인 탭과 다른 콘솔의 결과에는 값이 바뀌었을 수 있다고 알립니다.
- **반영되지 않은 그리드 변경 안내.** 그사이 다른 곳에서 바뀐 행이 있거나 콘솔에 끝내지 않은 트랜잭션이 남아 변경을 반영하지 못하면 이유와 다음에 할 일을 알려 줍니다. 아무것도 반영되지 않은 실패에서는 편집과 변경 검토 창이 그대로 남습니다.
- **감사 기록의 조건 조회.** WHERE 조건으로 테이블을 조회한 내역을 `public.orders WHERE id = 1`처럼 테이블과 조건으로 남깁니다.
- **Windows 창과 설치 프로그램.** `Ctrl+F`, `Ctrl+P`, `F5`와 입력칸 밖의 우클릭이 브라우저의 찾기 막대, 인쇄 창, 새로고침과 브라우저 메뉴를 열지 않습니다. 설치 프로그램과 제거 프로그램은 GridNib 아이콘으로 표시됩니다.

## SSH 서버의 SQLite 파일 조회

0.7.0부터 Windows 앱에서 SSH 서버의 SQLite 파일을 읽기 전용으로 열 수 있습니다. 서버에는 POSIX 셸과 Java 21 이상이 필요합니다. [릴리스 목록](https://github.com/ongjin/gridnib-release/releases)에서 앱과 버전이 같은 `GridNib-<버전>-SQLite-SSH-worker.tar.gz`를 받아 `SHA256SUMS.txt`로 검증하세요. SSH 접속에 쓸 계정으로 서버에 로그인한 뒤 파일이 있는 디렉터리에서 실행하세요.

```sh
mkdir -p "$HOME/.local/share/gridnib"
tar -xzf GridNib-0.10.0-SQLite-SSH-worker.tar.gz -C "$HOME/.local/share/gridnib"
```

GridNib의 SQLite 연결에서 **SSH 원격 파일 (읽기 전용)**을 선택한 뒤 SSH 호스트와 서버에서 보이는 DB 절대 경로를 입력하세요.

## 직접 판매를 시작할 때

현재 홈페이지는 제품 소개와 설치 파일 배포에 사용합니다. 구매·환불·개인정보 문의는 [me@zerry.co.kr](mailto:me@zerry.co.kr)로 받고, 공개 가능한 기능 질문은 GitHub Issues에서도 받습니다.

- 주문을 직접 받기 전에 판매 주체, 상호·대표자, 사업장 주소, 전화·이메일, 사업자등록번호와 통신판매업 신고 적용 여부를 확인합니다. 해당하는 판매자 표시·이용약관과 신고 정보를 실제 판매 화면에 반영합니다. [전자상거래법 제10조](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1027062761) · [제13조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1027063329)
- 구매 전에 확인할 최종 금액, 지급 방법·시기, 키 제공 방법·시점, 취소·환불 및 분쟁 접수 절차를 확정합니다. 디지털콘텐츠의 제공 개시와 청약철회 제한에는 별도 요건이 있어 키 발급만으로 환불 제한을 단정할 수 없습니다. [전자상거래법 제17·18조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029561303)
- 이메일 문의의 실제 보유 기간과 파기 방법을 확정해 개인정보 안내에 반영합니다. 주문을 받으면 구매자 연락처와 결제 기록 등 실제 처리 항목·근거·목적, 보유 기간·파기 방법, 해당하는 제공·위탁, 권리 행사 방법과 담당 연락처를 반영한 처리방침을 공개합니다. [개인정보 보호법 제15조](https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1034516315) · [제30조](https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029332499)
