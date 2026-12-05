# 악보 작업실

여러 악기로 곡을 만들고, 영상·음원·악보를 편집 가능한 악보로 옮기는 무료 웹 앱입니다.
수익 없이 공부와 취미로 만드는 프로젝트입니다.

사이트: https://lightnightkr.github.io/music/

## 사용한 모델의 저작권 표시와 라이선스

| 쓰는 곳 | 모델 · 파일 | 저작권 표시 | 라이선스 |
|---|---|---|---|
| 가져오기 탭에서 소리를 넷으로 가르기 (드럼·베이스·나머지·보컬; 받아 적기와 "원곡 소리도 갈래별로 가져오기") | SCNet · `sep/scnet.0.json`, `sep/scnet.1.json` | Copyright (c) 2024 starrytong | MIT |
| 가져오기 탭의 "피아노 독주곡은 피아노 전용 모델로 받아 적기" | Transkun · `sep/transkun.*.json`, `sep/transkun-heads.0.json`, `sep/transkun-buf.json` | Copyright (c) 2021 Yujia Yan | MIT |
| 보컬 꺼내기 탭의 "최고 품질"·"고품질", 가져오기 탭의 "노래만 고품질"과 "보컬 층은 보컬 전용 모델로 한 번 더 갈라 깨끗하게" | UVR MDX-Net (UVR-MDX-NET-Voc_FT · `sep/vocft.*.json`, UVR_MDXNET_1_9703 · `sep/mdx.*.json`) | Ultimate Vocal Remover · Anjok07, aufr33 | MIT |

- 원저자 저장소: https://github.com/starrytong/SCNet
- 가중치와 변환본(ONNX 포함)의 재배포 허용에 대한 원저자 확인: https://github.com/starrytong/SCNet/issues/35
- 체크포인트 배포: Music-Source-Separation-Training, Copyright (c) 2024 Roman Solovyev (ZFTurbo), MIT
- ONNX 변환본: https://huggingface.co/audiojs/scnet (둘로 나눠 base64로 담았을 뿐 내용은 그대로)
- 학습 데이터: MUSDB18-HQ (데이터셋 자체는 이 저장소에 들어 있지 않습니다)

- Transkun 원저자 저장소: https://github.com/Yujia-Yan/Skipping-The-Frame-Level (Yujia Yan, Frank Cwitkowitz, Zhiyao Duan)
- Transkun ONNX 변환본과 해설서: https://huggingface.co/TuesdayCrowd/transkun-onnx · 기준 디코더: https://github.com/TuesdayCrowd/audio-claudio (퍼블릭 도메인)
- Transkun 학습 데이터: MAESTRO (데이터셋 자체는 이 저장소에 들어 있지 않습니다)

- UVR 모델 저장소: https://github.com/Anjok07/ultimatevocalremovergui (모델을 쓰는 쪽은 MIT 라이선스를 지키고 UVR과 개발자를 밝혀 달라는 안내에 따름) · ONNX 배포: https://github.com/k2-fsa/sherpa-onnx

MIT 라이선스 전문과 출처는 [LICENSE-SCNet.txt](LICENSE-SCNet.txt), [LICENSE-Transkun.txt](LICENSE-Transkun.txt)에 있습니다. UVR 모델의 표시는 [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt)에 있습니다.

## 사용한 악기 소리

| 쓰는 곳 | 소리 · 파일 | 출처 | 라이선스 |
|---|---|---|---|
| 악기 소리 전반 | FluidR3_GM · `sounds/*.json` | Copyright (c) 2000-2002, 2008, 2013 Frank Wen · MP3 변환 Benjamin Gleitzman | MIT · CC BY 3.0 |
| 현악기의 짧은 음(스피카토), "바이올린 합주" | VSCO 2 Community Edition · `sounds/q_*.json`, `sounds/vlns.json` | Versilian Studios · 녹음 Sam Gossner, Simon Dalzell | CC0 1.0 |

- VSCO 2 CE 저장소: https://github.com/sgossner/VSCO-2-CE

그 밖에 쓰인 라이브러리·모델·악기 소리의 저작권 표시와 라이선스 전문은
[THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt)에 있습니다.
