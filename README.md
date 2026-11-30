# K BEAUTY LAB 홈페이지 (Vercel 배포용)

건양대학교 글로벌의료뷰티학과 이주연 교수 LAB 홈페이지입니다.
한국어·中文·English 전환과 학생 과제(기획서 PDF·영상) 제출 기능이 있습니다.

## 폴더 구성

- `index.html`: 홈페이지
- `blob-client.js`: 파일 업로드용 스크립트 (자동 생성, 수정하지 마세요)
- `api/`: 과제 제출·목록·삭제를 처리하는 서버 코드
- `package.json`: Vercel이 설치할 패키지 목록
- `src/`: `blob-client.js`의 원본

## 배포 순서

1. **GitHub에 올리기**
   github.com에서 새 저장소를 만듭니다(예: `kbeautylab`).
   "uploading an existing file"을 눌러 이 폴더 안의 파일과 폴더를 모두 끌어다 놓고 Commit합니다.
   `node_modules` 폴더는 올리지 않습니다.

2. **Vercel에서 가져오기**
   vercel.com에 GitHub 계정으로 로그인합니다.
   Add New → Project에서 방금 만든 저장소를 고릅니다.
   Project Name을 `kbeautylab`으로 하면 주소가 `kbeautylab.vercel.app`이 됩니다.
   이미 쓰는 이름이면 다른 이름을 넣으세요.
   Framework Preset은 "Other"로 두고 Deploy를 누릅니다.

3. **파일 저장소(Blob) 연결**
   프로젝트의 Storage 탭에서 Create → Blob을 고르고 이 프로젝트에 연결합니다.
   `BLOB_READ_WRITE_TOKEN`이 자동으로 등록됩니다.

4. **비밀번호 두 개 등록**
   Settings → Environment Variables에 다음 두 값을 추가합니다.

   | 이름 | 내용 |
   |---|---|
   | `SUBMIT_CODE` | 학생들에게 알려 줄 제출 코드 (예: `kyu2026`) |
   | `ADMIN_PASSWORD` | 교수님만 아는 관리 비밀번호 |

5. **다시 배포**
   Deployments 탭에서 최신 배포의 ⋯ → Redeploy를 눌러 위 설정을 적용합니다.

## 사용법

- **학생:** '학생 과제'에서 과목 탭을 고르고, 제출 코드와 함께 기획서 PDF(30MB 이하)·영상(500MB 이하) 또는 영상 링크를 올립니다.
- **교수님:** 목록 아래 '교수 관리'에 관리 비밀번호를 넣으면 학번이 보이고 과제를 지울 수 있습니다.
- **학기마다 할 일:** Vercel 환경 변수에서 `SUBMIT_CODE`를 바꾸고 Redeploy하면 새 제출 코드가 적용됩니다.

## 알아 둘 점

- **공개 범위:** 올라온 과제 목록(이름·제목·파일)은 사이트를 방문한 누구나 볼 수 있습니다. 학번은 관리 모드에서만 보입니다.
- **무료 요금제 한도:** Vercel 무료(Hobby) 요금제는 Blob 저장 용량과 전송량에 한도가 있습니다. 영상이 많으면 유튜브·드라이브 링크로 받는 편이 좋습니다.
- **문의하기 양식:** 아직 실제로 전송되지 않는 샘플입니다.
