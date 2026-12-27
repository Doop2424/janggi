# 귀마 초반 연구판

한국 장기에서 귀마 포진으로 둘 때의 초반 수순을 연구하는 웹 도구입니다.
https://doop2424.github.io/janggi/ 에서 바로 쓸 수 있고, 휴대폰에서는 브라우저 메뉴의 "홈 화면에 추가"로 앱처럼 열 수 있습니다.

## 기능

- 상대 포진(귀마, 원앙마, 면상, 마상상마, 상마마상)별 초반 20수 갈래와 수마다의 이유
- 어느 자리에서든 내장 AI와 직접 두기 (상대 세기, 빅장 규칙 선택, 무르기, 힌트)
- 직접 두기에서 추천보다 0.5 넘게 손해 본 수를 모아 다시 푸는 실수 복기
- 외통·기물 따내기 전술 문제 124개
- 지난 대국 저장과 다시 보기, 판별 평균 손해 추이, 기록 내보내기·가져오기

실수 기록과 설정은 쓰는 기기의 브라우저에만 저장됩니다. 서버로 보내는 정보는 없습니다.

## 한계

- 수와 평가는 장기 엔진이 계산한 것이고, 프로 기사의 기보나 검증된 정석이 아닙니다.
- 저장된 초반 수순은 빅장 없는 규칙으로 국면마다 2.5~8초 분석한 결과입니다.
- 수의 이유는 두기 전과 후의 판을 비교해 프로그램이 자동으로 쓴 문장입니다.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 화면과 동작 전체 |
| `gd.json` 등 `*.json` | 포진별로 미리 분석해 둔 수순 |
| `puzzles.json` | 전술 문제 (엔진끼리 둔 대국에서 뽑아 깊이 15로 확인한 것) |
| `worker.js`, `eng.wasm.bin` | 브라우저에서 도는 장기 엔진 |
| `janggi.nnue.bin` | 엔진이 쓰는 장기용 신경망 |
| `engine-source-changes.txt` | 엔진 빌드 스크립트와 원본 대비 변경 내역 |

## 출처와 라이선스

- 엔진: [Fairy-Stockfish](https://github.com/fairy-stockfish/Fairy-Stockfish) (GPLv3, `COPYING-GPLv3.txt`). 커밋 `4779441`을 브라우저용(WebAssembly, 스레드 1개)으로 빌드했고, 변경 내역 전체는 `engine-source-changes.txt`에 있습니다.
- 신경망: [Fairy-Stockfish-NNUE](https://github.com/fairy-stockfish/Fairy-Stockfish-NNUE)의 `janggi-9991472750de.nnue` (GPLv3)
- 초 기물 글씨: Yuji Boku 글꼴(SIL Open Font License 1.1)의 윤곽선
