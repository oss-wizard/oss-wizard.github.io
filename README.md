# OSS Wizard

OSS Wizard는 저장소별 SBOM을 공개 보안 공지와 대조하고, 설치 패키지에서 확인한 취약점의 검토와 조치 이력을 관리하는 서비스입니다.

- [서비스 소개와 제품 화면](https://oss-wizard.github.io/)
- [OSS Wizard 서비스 접속](https://oss-wizard.cloud/)
- [사용 매뉴얼](https://oss-wizard.github.io/guide/)

## 화면과 매뉴얼 갱신

홈의 제품 투어는 여섯 가지 업무 화면을 안내합니다. `index.html`에서 서비스 접속 버튼과 역할별 매뉴얼 링크를, `site.js`에서 투어 설명과 이동 경로를 수정할 수 있습니다. `guide/index.html`에는 역할별 조회 범위, 상신·결재 절차, 메뉴별 사용법과 용어 사전이 있습니다. 장을 추가할 때는 데스크톱 목차와 모바일 목차도 함께 갱신합니다.

홈과 매뉴얼은 CSS·JS 주소에 파일 SHA-256의 앞 10자리를 `v` 값으로 붙여 브라우저 캐시를 구분합니다.

`assets/screens/`의 이미지는 예시 조직과 저장소 데이터로 실행한 포털에서 캡처했습니다. 화면을 교체할 때는 동일한 예시를 라이트·다크 테마에서 각각 캡처해 `<화면>-light.webp`와 `<화면>-dark.webp`로 저장합니다. 현재 이미지 크기는 2160 × 1257입니다.

## 미리보기와 게시

저장소 루트에서 아래 명령을 실행한 뒤 브라우저에서 `http://localhost:8000`을 엽니다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

GitHub Pages가 `main` 브랜치의 루트 디렉터리를 게시합니다. 글이나 화면을 변경한 뒤에는 홈페이지의 제품 투어와 매뉴얼의 해당 항목을 함께 확인합니다.

본문 글꼴은 SIL Open Font License로 제공되는 Pretendard입니다. [글꼴 라이선스](assets/font-license.txt)
