# GridNib 공개 배포 저장소

[GridNib 공식 홈페이지](https://grid-nib.zerry.co.kr/)에서 제품과 [플랫폼별 설치본 배포 상태](https://grid-nib.zerry.co.kr/#download)를 확인하세요. Windows x64 설치 파일, SSH 서버용 SQLite 작업자와 SHA-256 체크섬은 [최신 릴리스](https://github.com/ongjin/gridnib-release/releases/latest)에서 받을 수 있습니다. [이용권 및 구매 안내](https://grid-nib.zerry.co.kr/license.html) · [개인정보 처리 안내](https://grid-nib.zerry.co.kr/privacy.html)

Free는 SQL 연결 무제한 저장, 콘솔, 테이블 탐색, SSH·AWS SSM, SQLite 샘플의 그리드 편집을 제공합니다. Editor(월 2,900원)는 실제 SQL DB의 그리드 편집을 추가합니다. Pro(월 4,900원 또는 평생 1회 99,000원)는 Editor 기능에 NoSQL, 환경 비교, 반복 조회, PostgreSQL 실행 계획 저장·비교, 로컬 변경 이력과 로컬 MCP를 더합니다. 반복 조회에서는 주문번호 하나로 SQL 행, Redis 값, Elasticsearch·OpenSearch 문서를 함께 확인할 수 있습니다. AI 클라이언트는 사용자가 허용한 연결의 구조와 데이터를 조회하고 지원 SQL 엔진의 예상 실행 계획을 읽을 수 있습니다. AI 이용료는 사용자의 AI 서비스 요금제에 따릅니다.

새 설치본과 SHA-256은 플랫폼별 검증을 마친 뒤 버전별 GitHub Release에 첨부합니다. 공개된 파일의 다운로드 주소를 확인한 뒤 공식 홈페이지에 연결하며, 준비 중인 플랫폼은 배포 상태만 표시합니다.

## 0.9.0에서 달라진 점

- **여러 테이블을 탭으로 열기.** 탭마다 필터, 스크롤 위치, 열 너비와 아직 적용하지 않은 편집을 유지합니다. Windows에서는 `Ctrl+P`로 테이블을 찾고, `Ctrl+1`~`9`로 탭을 전환하고, `Ctrl+Shift+T`로 닫은 탭을 다시 엽니다.
- **그리드 탐색과 내보내기.** 셀 범위를 선택해 복사하거나 현재 페이지에서 `Ctrl+F`로 값을 찾을 수 있습니다. 셀을 우클릭하면 그 값으로 필터를 걸거나 행 상세 정보를 보고, 외래 키가 가리키는 행을 새 탭에 열 수 있습니다. 선택 영역과 현재 페이지는 CSV·JSON·SQL INSERT로 복사하거나 저장하고, 여러 페이지의 콘솔 결과는 전체를 파일로 내보낼 수 있습니다.
- **실행 중인 SQL 중단.** SQL 콘솔의 **중단** 버튼으로 실행 중인 문장을 멈추고 같은 연결의 탭에서 작업을 이어갑니다. SSH 원격 SQLite는 연결을 종료해 중단합니다. 쿼리 입력 시 객체 트리의 불필요한 갱신과 SQL 작업자의 초기 메모리 사용량도 줄였습니다.
- **DB 비밀번호 자동 보관.** 연결을 저장하면 입력한 비밀번호를 Windows 자격 증명 관리자 또는 macOS 로그인 키체인에 보관합니다. 비밀번호가 없던 기존 프로필도 저장된 사용자 이름으로 로그인에 성공하면 다음 접속부터 보관한 비밀번호를 사용합니다.
- **AI 접근 권한과 감사 기록.** Pro의 로컬 MCP에서는 AI 클라이언트마다 권한을 발급하고 볼 수 있는 연결을 지정합니다. 저장된 연결에 AI 전용 DB 계정을 설정할 수 있으며, 기존 MCP 설정은 기본 권한으로 이어집니다. **설정 → 감사 기록**에서 최근 90일간 이 기기에서 사용자가 실행한 SQL과 AI 요청의 수행 결과를 확인할 수 있습니다.

## SSH 서버의 SQLite 파일 조회

0.7.0부터 Windows 앱에서 SSH 서버의 SQLite 파일을 읽기 전용으로 열 수 있습니다. 서버에는 POSIX 셸과 Java 21 이상이 필요합니다. [릴리스 목록](https://github.com/ongjin/gridnib-release/releases)에서 앱과 버전이 같은 `GridNib-<버전>-SQLite-SSH-worker.tar.gz`를 받아 `SHA256SUMS.txt`로 검증하세요. SSH 접속에 쓸 계정으로 서버에 로그인한 뒤 파일이 있는 디렉터리에서 실행하세요.

```sh
mkdir -p "$HOME/.local/share/gridnib"
tar -xzf GridNib-0.9.0-SQLite-SSH-worker.tar.gz -C "$HOME/.local/share/gridnib"
```

GridNib의 SQLite 연결에서 **SSH 원격 파일 (읽기 전용)**을 선택한 뒤 SSH 호스트와 서버에서 보이는 DB 절대 경로를 입력하세요.

## 직접 판매를 시작할 때

현재 홈페이지는 제품 소개와 설치 파일 배포에 사용합니다. 구매·환불·개인정보 문의는 [me@zerry.co.kr](mailto:me@zerry.co.kr)로 받고, 공개 가능한 기능 질문은 GitHub Issues에서도 받습니다.

- 주문을 직접 받기 전에 판매 주체, 상호·대표자, 사업장 주소, 전화·이메일, 사업자등록번호와 통신판매업 신고 적용 여부를 확인합니다. 해당하는 판매자 표시·이용약관과 신고 정보를 실제 판매 화면에 반영합니다. [전자상거래법 제10조](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1027062761) · [제13조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1027063329)
- 구매 전에 확인할 최종 금액, 지급 방법·시기, 키 제공 방법·시점, 취소·환불 및 분쟁 접수 절차를 확정합니다. 디지털콘텐츠의 제공 개시와 청약철회 제한에는 별도 요건이 있어 키 발급만으로 환불 제한을 단정할 수 없습니다. [전자상거래법 제17·18조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029561303)
- 이메일 문의의 실제 보유 기간과 파기 방법을 확정해 개인정보 안내에 반영합니다. 주문을 받으면 구매자 연락처와 결제 기록 등 실제 처리 항목·근거·목적, 보유 기간·파기 방법, 해당하는 제공·위탁, 권리 행사 방법과 담당 연락처를 반영한 처리방침을 공개합니다. [개인정보 보호법 제15조](https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1034516315) · [제30조](https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029332499)
