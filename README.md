# 바코드 씨 웹 버전

유니티 없이 이 폴더만으로 게임, 랭킹, 상품 조회가 모두 돌아갑니다.

## Render에 올리기
1. GitHub에서 새 저장소를 만들고 이 폴더 **안의 내용**을 모두 올립니다. `server.js`가 저장소 첫 화면에 보여야 합니다.
2. Render → New → Blueprint → 그 저장소를 고릅니다.
3. `MONGODB_URI`에 MongoDB 주소를 넣습니다. 비우면 서버가 재시작될 때 랭킹이 사라집니다. `KFDA_KEY`(식품안전나라)는 선택입니다.
4. 나온 주소를 휴대폰의 크롬이나 사파리로 엽니다. 카카오톡 안에서는 카메라가 안 열릴 수 있습니다.

- 랭킹 기록 지우기: `주소/ranking?admin` (비밀번호는 Render의 `ADMIN_KEY`)
- 내 PC에서 보기: Node.js 22 이상을 설치하고 `npm install`, `npm start` 후 http://localhost:3000
- 물고기, 재화, 상품 사진은 플레이한 브라우저에 저장됩니다. 방문 기록을 지우면 함께 사라집니다.

## 사용한 것
zxing-wasm(MIT, ZXing-C++ Apache-2.0), Black Han Sans·Pretendard(OFL), Fluent Emoji(MIT), 상품 정보 Open Food Facts(ODbL)·UPCitemdb·Google Books·식품안전나라. 라이선스 전문은 `licenses` 폴더에 있습니다.
