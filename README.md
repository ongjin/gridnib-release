# GridNib 공개 배포 저장소

[GridNib 공식 홈페이지](https://grid-nib.zerry.co.kr/)에서 제품과 [플랫폼별 설치본 배포 상태](https://grid-nib.zerry.co.kr/#download)를 확인하세요. Windows x64 설치 파일, SSH 서버용 SQLite 작업자와 SHA-256 체크섬은 [최신 릴리스](https://github.com/ongjin/gridnib-release/releases/latest)에서 받을 수 있습니다. [이용권 및 구매 안내](https://grid-nib.zerry.co.kr/license.html) · [개인정보 처리 안내](https://grid-nib.zerry.co.kr/privacy.html)

Free는 SQL 연결 무제한 저장, 콘솔, 테이블 탐색, SSH·AWS SSM과 실제 SQL 데이터의 그리드 편집을 제공합니다. Pro는 NoSQL, 환경 비교, 반복 조회, PostgreSQL 실행 계획 저장·비교, 로컬 변경 이력과 로컬 MCP를 더합니다. Pro 1년 구독은 14일 무료 체험 후 연 59,900원($49), Pro 평생은 1회 129,000원($99)입니다. 현재 운영 사이트에서 결제는 받지 않습니다. [이용약관](https://grid-nib.zerry.co.kr/terms.html) · [환불 규정](https://grid-nib.zerry.co.kr/refund.html)

새 설치본과 SHA-256은 플랫폼별 검증을 마친 뒤 버전별 GitHub Release에 첨부합니다. 공개된 파일의 다운로드 주소를 확인한 뒤 공식 홈페이지에 연결하며, 준비 중인 플랫폼은 배포 상태만 표시합니다.

## 0.12.0에서 달라진 점

- 연결 목록과 스키마 탐색기를 왼쪽에 모았습니다. 설정에서 양쪽으로 분리하거나 오른쪽으로 옮길 수 있습니다. 탭을 끌어 순서를 바꾸고 우클릭으로 고정하거나 다른 탭의 결과를 나란히 확인하세요.
- 설정을 작업 탭으로 열고, 설정 이름을 검색하거나 바꾼 항목만 볼 수 있습니다. 테마, 글꼴, 행 높이, 연결별 환경 표시와 유휴 종료 시간도 조정할 수 있습니다.
- **Ctrl+Shift+P**로 명령을 검색하세요. 키맵을 고르거나 단축키를 직접 지정할 수 있습니다. **Ctrl+Shift+F**로 객체와 열을 찾고 **Ctrl+Shift+L**로 SQL을 정리합니다.
- SQL 편집기에서 **Ctrl+Enter**는 선택한 부분을 실행합니다. 선택한 내용이 없으면 기본적으로 커서가 있는 문장을 실행합니다. 편집기 전체를 실행하려면 **Ctrl+Shift+Enter**를 누르세요.
- 운영으로 지정한 연결에 쓰거나 WHERE 없이 UPDATE·DELETE를 실행하기 전에 확인합니다. 연결별로 그리드를 읽기 전용으로 설정할 수 있습니다.
- 저장한 SQL 연결을 열면 이전 탭과 SQL 문서를 복원합니다. 실행 전의 SQL도 기기에 평문으로 저장됩니다. **설정 → 일반**에서 복원을 끄고 **기록 및 저장 공간**에서 저장된 탭을 지울 수 있습니다. 시작할 때 자동 연결은 기본으로 꺼져 있습니다.

## 0.11.1에서 달라진 점

- 연결이 끊긴 뒤 새 연결 창에서 같은 프로필을 골라도 미적용 편집을 버릴지 먼저 확인합니다.
- 그리드에서 잘못된 날짜와 시각을 입력하면 해당 변경 묶음을 롤백합니다.
- SQL INSERT로 내보낼 때 바이너리 값을 보존하고 CSV와 JSON에서 중복 열 이름을 구분합니다. SSH 원격 SQLite의 바이너리를 내보내려면 서버 작업자도 0.11.1로 교체하세요.
- 인증번호 재발송이 실패해도 유효한 기존 번호를 쓸 수 있습니다. 다시 요청할 수 있는 시간도 표시합니다.
- SQL 커밋 시 라이선스 갱신 대기를 없앴습니다. 대용량 변경 이력을 저장한 뒤와 감사 기록을 열 때 메모리 사용량을 줄였습니다.

## 0.11.0에서 달라진 점

- **SQL 그리드 편집을 Free에 포함했습니다.** 실제 SQL 테이블과 편집 가능한 조회 결과에서 행을 추가·수정·삭제하고 변경을 검토해 커밋하거나 롤백할 수 있습니다.
- **유료 기기 등록을 갱신합니다.** 기존 사용자는 업데이트 후 원래 GN2 코드와 발급 이메일로 같은 PC에서 한 번 다시 인증하세요. 새 등록 자리를 쓰지 않습니다. Windows에서는 P-256 서명을 지원하는 TPM이 필요합니다. 정식 앱은 기기의 키로 사용권을 자동 확인합니다. 기존 GN1 오프라인 키는 받지 않습니다.
- 신규 Pro 1년권은 기기 1대, 평생권은 2대까지 등록합니다. 2대 조건으로 발급한 기존 이용권은 한도를 유지합니다. 유료 기능은 한 번에 한 기기에서 사용합니다.
- 감사 기록에서 SQL 구문을 색상으로 구분하며, **기록 모두 삭제**로 이전 기록을 지울 수 있습니다. 데이터베이스를 지정하지 않은 PostgreSQL 연결은 기본 데이터베이스로 시작합니다.

## SSH 서버의 SQLite 파일 조회

0.7.0부터 Windows 앱에서 SSH 서버의 SQLite 파일을 읽기 전용으로 열 수 있습니다. 서버에는 POSIX 셸과 Java 21 이상이 필요합니다. [릴리스 목록](https://github.com/ongjin/gridnib-release/releases)에서 앱과 버전이 같은 `GridNib-<버전>-SQLite-SSH-worker.tar.gz`를 받아 `SHA256SUMS.txt`로 검증하세요. SSH 접속에 쓸 계정으로 서버에 로그인한 뒤 파일이 있는 디렉터리에서 실행하세요.

```sh
mkdir -p "$HOME/.local/share/gridnib"
tar -xzf GridNib-0.12.0-SQLite-SSH-worker.tar.gz -C "$HOME/.local/share/gridnib"
```

GridNib의 SQLite 연결에서 **SSH 원격 파일 (읽기 전용)**을 선택한 뒤 SSH 호스트와 서버에서 보이는 DB 절대 경로를 입력하세요.

## 직접 판매를 시작할 때

현재 홈페이지는 제품 소개와 설치 파일 배포에 사용합니다. 구매·환불·개인정보 문의는 [me@zerry.co.kr](mailto:me@zerry.co.kr)로 받고, 공개 가능한 기능 질문은 GitHub Issues에서도 받습니다.

- 주문을 직접 받기 전에 판매 주체, 상호·대표자, 사업장 주소, 전화·이메일, 사업자등록번호와 통신판매업 신고 적용 여부를 확인합니다. 해당하는 판매자 표시·이용약관과 신고 정보를 실제 판매 화면에 반영합니다. [전자상거래법 제10조](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1027062761) · [제13조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1027063329)
- 구매 전에 확인할 최종 금액, 지급 방법·시기, 키 제공 방법·시점, 취소·환불 및 분쟁 접수 절차를 확정합니다. 디지털콘텐츠의 제공 개시와 청약철회 제한에는 별도 요건이 있어 키 발급만으로 환불 제한을 단정할 수 없습니다. [전자상거래법 제17·18조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029561303)
- 이메일 문의의 실제 보유 기간과 파기 방법을 확정해 개인정보 안내에 반영합니다. 주문을 받으면 구매자 연락처와 결제 기록 등 실제 처리 항목·근거·목적, 보유 기간·파기 방법, 해당하는 제공·위탁, 권리 행사 방법과 담당 연락처를 반영한 처리방침을 공개합니다. [개인정보 보호법 제15조](https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1034516315) · [제30조](https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029332499)
