# APEX GT v0.34.0 · 열 개 서킷의 풍경과 햇빛 아래 달라지는 그림자

2027년 1월 2일 · [차고 열기](https://bluepika.github.io/apexai/) · [상세 릴리즈 노트](https://bluepika.github.io/apexai/releases/0.34.0.html)

- 스파의 숲과 라디옹, 세팡의 열대 식생, 싱가포르와 상하이, 야스 마리나의 물가를 다듬었습니다.
- 건물 59동과 주택 12채, 타이어 방호벽 51곳을 개선하고 타이어벽과 돔의 셰이더를 출발 전에 준비합니다.
- 데스크톱 WebGPU에서는 고정된 배경 그림자를 재사용합니다. WebGL 2와 터치 기기는 실시간 그림자를 유지합니다.
- [v0.33.0의 변경 사항](https://bluepika.github.io/apexai/releases/0.33.0.html)도 이번 공개판에 포함했습니다. 젖은 노면과 폭우의 그립을 구분하고 비가 올 때 TC ON과 ABS 5로 시작합니다.
- 처음 서킷에 들어갈 때 배경 데이터가 추가됩니다. 높은 해상도에서 주행이 끊기면 Medium을 권장합니다.

[스파 주행](https://bluepika.github.io/apexai/?track=spa&session=attack&pilot=manual&car=ferrari-296-gtb&physics=new&quality=high&weather=clear) · [리소스 출처와 이용 조건](LICENSE.txt)

---

# APEX GT v0.32.0 · 싱가포르의 밤과 몬자 첫 코너의 탈출로

2026년 12월 27일 · [차고 열기](https://bluepika.github.io/apexai/) · [싱가포르 폭우 관전](https://bluepika.github.io/apexai/?track=singapore&session=sprint&pilot=LEC&car=ferrari-296-gtb&quality=high&physics=new&weather=rain&rain=heavy&camera=cockpit&mirrors=1) · [상세 변경 이력](https://bluepika.github.io/apexai/releases/0.32.0.html)

- Modern에서 네 차종의 콕핏과 실시간 미러를 추가했습니다. 데스크톱 High·Ultra 스프린트 관전에서는 차종을 바꿀 때 생기는 끊김을 줄이기 위해 운전석을 미리 준비합니다.
- 젖음과 폭우에 따라 와이퍼와 빗줄기가 달라집니다. WebGPU에서 물보라와 싱가포르 야간 조명을 지원합니다. 효과는 기기와 그래픽 설정에 따라 달라집니다.
- 10개 서킷의 배경을 다듬었습니다. 몬자에서는 Modern의 수동 타임어택·예선 중에 T1 탈출로를 이용할 수 있습니다.
- 같은 차종의 동일한 차체 부품을 묶어 그려 스프린트의 렌더링 부담을 줄였습니다. 개별 부품 셰이더를 준비한 뒤에도 이 최적화가 유지됩니다.
- 휴대폰 자이로 조향과 그래픽 설정, 일시정지 메뉴를 개선했습니다. 설정의 시스템 탭에서 게임과 공통 물리 v0.35.0, 렌더러 정보를 확인할 수 있습니다.
- 차고에서 직전 공개판 v0.28.0을 포함해 총 21개 버전을 선택할 수 있습니다.

---

# APEX GT v0.28.0 · 가속과 제동 동시 입력

2026년 12월 24일 · [차고 열기](https://bluepika.github.io/apexai/) · [상하이 296 GTB](https://bluepika.github.io/apexai/?track=shanghai&session=attack&pilot=manual&car=ferrari-296-gtb&physics=new&quality=high) · [변경 이력](https://bluepika.github.io/apexai/releases/0.28.0.html)

- 신규 물리에서 전진 중 두 페달을 겹쳐 밟을 수 있습니다. 엔진 구동과 각 바퀴의 제동이 함께 작용합니다.
- 키보드에서는 W와 S 또는 위·아래 방향키를 함께 누르세요. Shift도 누르면 가속 35%와 제동 25%가 목표입니다. 터치 화면에서는 두 손가락으로 페달을 따로 조절할 수 있습니다.
- Space는 가속을 끊고 최대 제동을 겁니다. 클래식 물리는 기존처럼 제동을 우선합니다.
- 차고 왼쪽 위 버전 메뉴에서 직전 v0.27.0을 포함한 이전 19개 버전을 선택할 수 있습니다.

---

# APEX GT v0.27.0 · 서킷별 아스팔트와 빛 표현

2026년 12월 24일 · [차고 열기](https://bluepika.github.io/apexai/) · [상하이 스프린트](https://bluepika.github.io/apexai/?track=shanghai&quality=high&session=sprint&pilot=HAM) · [싱가포르 우천 관전](https://bluepika.github.io/apexai/?track=singapore&quality=high&session=sprint&pilot=LEC&weather=rain) · [변경 이력](https://bluepika.github.io/apexai/releases/0.27.0.html)

- 네 종류의 아스팔트를 바탕으로 10개 서킷의 노면 색과 요철, 마모와 젖은 표면을 다듬었습니다. 타이어 접지력과 주행 물리는 그대로입니다.
- Modern 렌더러의 조명과 차량 반사, 바퀴 아래 그림자와 원경을 개선했습니다. High와 Ultra에서 모션 블러를 0~100%로 조절할 수 있습니다. 기본값은 45%입니다.
- 초기 로딩에서 그래픽 장치 준비와 환경 조명 처리를 병렬화했습니다. 차고와 주행 중의 프레임을 구분해 표시합니다.
- 차고에서 이전 18개 버전도 선택할 수 있습니다.

---

# APEX GT v0.26.0 · 9개 서킷의 풍경과 버전 선택

2026년 12월 20일 · [차고 열기](https://bluepika.github.io/apexai/) · [스즈카 타임어택](https://bluepika.github.io/apexai/?track=suzuka&session=attack&pilot=manual) · [뉘르부르크링 GP 관전](https://bluepika.github.io/apexai/?track=nurburgring&session=sprint&pilot=ANT) · [변경 이력](https://bluepika.github.io/apexai/releases/0.26.0.html)

- 스즈카 교량은 코스 경사에 맞춰 다듬었고 뉘르부르크링 GP 관중석은 지면에 맞게 배치했습니다.
- 야스 마리나·싱가포르·세팡·스파·실버스톤·몬자·레드불 링의 배경과 주요 시설을 개선했습니다.
- 차고의 버전 번호를 누르면 첫 공개판부터 최신판까지 18개 버전을 선택할 수 있습니다. 스파에서 296 GTB로 두 버전의 주행감을 비교해 보세요. 이전 버전은 설정과 기록을 따로 저장합니다.

---

# APEX GT v0.25.0 · 상하이 시설과 타이어 설정

2026년 12월 20일 · [차고 열기](https://bluepika.github.io/apexai/) · [우천 스프린트 관전](https://bluepika.github.io/apexai/?track=shanghai&session=sprint&pilot=LEC&physics=new&tyres=on&compound=wet&frontPsi=27&rearPsi=27&tc=ON&weather=rain&air=20) · [변경 이력](https://bluepika.github.io/apexai/releases/0.25.0.html)

- 상하이의 개러지 33개, 관중석과 스카이브리지를 개선했습니다. 10개 서킷에 피트 장비와 랩 표시, 노면과 연석 디테일을 더했습니다.
- 차고의 신규 물리 설정에서 타이어 모델을 켜면 래디얼·소프트·미디엄·하드·레인과 앞뒤 냉간 공기압을 선택할 수 있습니다. 기본값은 래디얼과 앞뒤 27 psi입니다.
- 바퀴별로 제동 시 발열과 주행풍에 의한 냉각을 계산합니다. 최신 렌더러에서는 디스크 온도에 맞춰 붉은빛이 변하고 고속 주행 시 휠이 거꾸로 보이는 현상도 줄었습니다.

---

# APEX GT v0.24.0 · AI 코너 주행과 키보드 조향 보조

2026년 12월 19일 · [차고 열기](https://bluepika.github.io/apexai/) · [상하이 AI 관전](https://bluepika.github.io/apexai/?track=shanghai&session=sprint&pilot=LEC&physics=new&tyres=on&tc=ON&weather=clear&air=20) · [변경 이력](https://bluepika.github.io/apexai/releases/0.24.0.html)

- AI가 예선과 스프린트에서 마른 노면의 코너 속도를 더 유지합니다. 긴 제동 구간에서 코너링에 쓰는 접지력을 고려해 제동 시점과 강도를 정합니다.
- 신규 물리의 키보드 조향 보조를 켜면 앞바퀴가 밀릴 때 조향각이 늘어나는 속도가 느려집니다. 차고 설정과 일시정지 화면에서 보조를 켜거나 끄고 감도와 슬립각 여유를 조절할 수 있습니다.
- 기본값은 보조 ON, 조향 감도 100%, 슬립각 여유 +12%입니다. 일반 계기판의 노란색 전륜 조향 수치를 제거했습니다.

---

# APEX GT v0.23.1 · 타이어 온도와 마모, 타임어택 정지 출발

2026년 12월 19일 · [차고 열기](https://bluepika.github.io/apexai/) · [상하이 타이어 모델 체험](https://bluepika.github.io/apexai/?track=shanghai&session=attack&pilot=manual&car=ferrari-296-gtb&physics=new&tyres=on&tc=ON) · [변경 이력](https://bluepika.github.io/apexai/releases/0.23.1.html)

- 타임어택은 정지 상태에서 가속합니다. 계측선을 통과하면 시간이 시작됩니다. 예선은 140 km/h 롤링 출발을 유지합니다.
- 신규 물리에서 **타이어 온도·마모**를 켜면 각 바퀴의 미끄러짐, 주행풍과 노면 접촉에 따라 온도와 접지력이 변합니다. 초기값은 미적용입니다.
- 계기판에 네 바퀴의 표면 온도를 표시합니다. 일시정지하면 내부 온도와 마모율도 확인할 수 있습니다. 관전 중에는 선택한 차량의 상태를 표시합니다.
- Modern 렌더러에서 가벼운 슬립으로 인한 연기와 스키드 마크를 줄였습니다.

---

# APEX GT v0.22.0 · 차종별 서스펜션과 충돌 감지 최적화

2026년 12월 19일 · [차고 열기](https://bluepika.github.io/apexai/) · [상하이 직접 운전](https://bluepika.github.io/apexai/?track=shanghai&session=sprint&pilot=manual&physics=new) · [변경 이력](https://bluepika.github.io/apexai/releases/0.22.0.html)

- **서스펜션**　새 물리 모드에서 296 GTB, 720S, 우라칸 STO, 911 GT3의 앞뒤 스프링과 댐퍼를 각각 조정했습니다. 연석을 넘거나 코너를 돌 때 바퀴별 하중이 달라집니다.
- **충돌 감지**　초당 120회 물리 계산을 유지하면서 다음 순간 차체가 움직일 범위에 따라 연속 충돌 감지를 켭니다.
- **스프린트**　평탄한 그리드에서 출발 신호 후에도 차량이 멈춰 있을 수 있는 문제를 해결했습니다.
- **빗길 주행**　일부 코너에서 차 뒤쪽이 더 쉽게 미끄러질 수 있습니다. TC와 ABS 설정은 그대로입니다.

---

# APEX GT v0.21.0 · AI 레이싱 라인과 엔진 브레이크

2026년 12월 18일 · [차고 열기](https://bluepika.github.io/apexai/) · [상하이에서 ANT 관전](https://bluepika.github.io/apexai/?track=shanghai&session=sprint&pilot=ANT) · [변경 이력](https://bluepika.github.io/apexai/releases/0.21.0.html)

- **레이싱 라인**　10개 서킷에서 AI가 예선과 단독 주행 중 코너 바깥에서 진입해 안쪽 정점을 찍고 다시 넓게 가속합니다. 경합할 때는 옆차의 위치와 추월 공간을 살핍니다.
- **제동과 변속**　새 물리 모드에서는 강하게 브레이크를 밟을 때도 엔진 제동이 이어집니다. 기어를 내릴 때 회전수를 맞추고 차종에 따라 뒷바퀴의 회전 차이를 제어합니다.
- **키보드**　시속 7.2km 이상으로 전진할 때 S 또는 ↓를 누르면 약 0.1초에 브레이크 입력이 100%가 됩니다. Shift 부분 제동과 터치 페달 조작은 그대로입니다.

---

# APEX GT v0.20.2 · 관전 카메라와 경기 신호

2026년 12월 16일 · [차고 열기](https://bluepika.github.io/apexai/) · [세팡에서 VER 관전](https://bluepika.github.io/apexai/?track=sepang&session=sprint&pilot=VER) · [변경 이력](https://bluepika.github.io/apexai/releases/0.20.2.html)

- **관전 카메라**　외부 시점에서 좌우로 드래그하면 차량 주위를 돌고, 위아래로 드래그하면 높이를 조절합니다. 마우스 휠이나 두 손가락으로 거리를 바꿀 수 있습니다. 차량을 바꿔도 구도는 유지됩니다. 시점 버튼이나 C로 기본 구도에 돌아옵니다.
- **마지막 랩과 피니시**　선두가 마지막 랩에 들어설 때 메인 포스트에서 LAST 보드를 들고, 결승선에 다가오면 체커기를 흔듭니다.
- **출발등**　관전과 직접 운전 모두 출발 전 안내 문구를 없앴습니다. 적색등이 꺼지면 GO가 잠시 나타납니다.

---

# APEX GT v0.20.1 · 스프린트 출발과 코너 경합

2026년 12월 16일 · [차고 열기](https://bluepika.github.io/apexai/) · [몬자에서 출발 관전](https://bluepika.github.io/apexai/?track=monza&session=sprint&pilot=NOR) · [변경 이력](https://bluepika.github.io/apexai/releases/0.20.1.html)

- **스타트**　10개 서킷에서 AI가 출발 차로를 따라 가속합니다. 선수의 반응 시간과 차종별 가속 성능이 초반 순위에 영향을 줍니다.
- **직선과 코너**　앞이 열린 직선에서 가속 페달을 끝까지 밟고, 코너에 진입하면서 브레이크 압력을 줄입니다. 옆 차와의 간격을 살피며 추월과 방어에 유리한 주행선을 선택합니다.
- **슬립스트림과 더티에어**　앞차를 바짝 따라가면 항력과 다운포스가 함께 줄어듭니다. T 키로 변화를 확인할 수 있습니다.
- **출전 차량**　LEC·HAM·REF는 296 GTB, NOR는 720S, ANT는 Huracán STO, VER는 911 GT3로 출전합니다.
- **그래픽과 모바일**　여섯 서킷의 배경을 보강하고 차량과 시설물의 렌더링을 최적화했습니다. 출발 직후 차량 반사를 갱신할 때 발생하던 화면 정지를 줄였습니다. 모바일 관전 화면에서는 미니맵과 계기판이 아래로 내려갑니다.

---

# APEX GT v0.19.1 · 차고와 스프린트 로딩

2026년 12월 15일 · [차고 열기](https://bluepika.github.io/apexai/) · [몬자 스프린트](https://bluepika.github.io/apexai/?track=monza&session=sprint&pilot=manual) · [변경 이력](https://bluepika.github.io/apexai/releases/0.19.1.html)

- **첫 접속**　게임을 여는 순간부터 준비 중인 항목을 표시합니다. 모바일 기본 그래픽인 Classic은 게임과 기본 차량, 나무, 서킷 시설물을 동시에 불러옵니다.
- **스프린트**　스프린트를 선택하면 필요한 차량을 미리 받습니다. 브라우저가 데이터 절약 모드를 알려 오면 추가 차량은 출발할 때 받습니다. 차량 모델 4종과 그리드 6대가 준비되는 과정을 확인할 수 있습니다.
- **재시도와 취소**　연결 문제로 진행이 멈추면 다시 시도할 수 있습니다. 스프린트 준비 중에는 차고로 돌아갈 수 있습니다.

---

# APEX GT v0.19.0 · 10개 서킷 스프린트

2026년 12월 15일 · [차고 열기](https://bluepika.github.io/apexai/) · [서킷별 바로 가기](https://bluepika.github.io/apexai/releases/0.19.0.html)

- **레이스**　2랩 예선, 6대 3랩 스프린트, 출발 신호와 결승 판정을 지원합니다. 직접 운전하거나 AI 드라이버를 골라 관전할 수 있습니다.
- **주행**　맑음·흐림·비와 기온을 선택합니다. 차종별 앞뒤 다운포스, TC와 런치 컨트롤을 적용했습니다. AI는 추월과 방어, 미끄러짐에 따른 자세 회복을 시도합니다.
- **그래픽**　PC에서 Modern 렌더러를 사용할 수 있습니다. 나무, 방호벽, 조명과 제동 표지를 개선했습니다. [크레딧과 사용 조건](LICENSE.txt)
- **모바일**　터치 기기는 기본적으로 Classic을 사용합니다. 차고에서 서킷을 불러오는 동안 차량을 살펴볼 수 있습니다. 설정에서 성능 표시를 켜면 FPS와 P95 프레임 시간이 표시됩니다.

---

# APEX GT v0.16.0 · Porsche 911 GT3 (992.2)

2026년 12월 14일 · [GT3로 상하이 열기](https://bluepika.github.io/apexai/?car=porsche-911-gt3-992-2&track=shanghai) · [차고 열기](https://bluepika.github.io/apexai/)

## 네 번째 차, 911 GT3

GT3는 직선 가속에서 기존 세 대에 뒤집니다. 코너에서는 속도를 더 유지하고, 탈출할 때는 일찍 가속할 수 있도록 세팅했습니다. 상하이 **T7–T10 연습**에서 코너를 이어 가며 비교해 보세요. 긴 직선에서의 차이는 **직선 시험 · 140**으로 확인할 수 있습니다.

- **차량**　4.0 L 자연흡기 수평대향 6기통, 510 PS, 450 Nm, 7단 PDK를 적용했습니다. 차고에서 차량 선택 왼쪽 화살표를 누르면 첫 차에서 바로 GT3로 이동합니다.
- **핸들링**　신규 물리에서 RR의 특성을 살리기 위해 정적 하중을 앞 40%, 뒤 60%로 설정했습니다. 코너 탈출 시 두 뒷바퀴에 걸리는 하중에 따라 구동력을 나눕니다. TC를 끄면 과한 가속으로 뒤가 흐를 수 있습니다.
- **사운드**　낮은 회전수의 배기음부터 6,000 rpm 이후 커지는 흡기음, 9,000 rpm 부근의 고음까지 실시간으로 합성합니다. PDK가 단수를 올릴 때 잠깐 끊기는 소리와 내릴 때 회전수를 맞추는 소리도 담았습니다. 차고에서 **사운드 → 엔진음 듣기**를 눌러 보세요.
- **외관**　기본 라임 도장과 중앙 스트라이프, 네 점 헤드램프, 리어 윙과 가로형 제동등을 적용했습니다. 차고에서 색상을 바꾸고 차량을 돌려 볼 수 있습니다.

## 모바일 조향

v0.15.2에서 미리 선보인 모바일 조향 개선도 이번 운영 버전에 포함했습니다. 핸들과 중앙 표시가 커졌고, 중앙 근처의 작은 드래그로 조향을 더 세밀하게 조절할 수 있습니다. 끝까지 드래그하면 기존 최대 타각까지 돌아갑니다.

**조작 설정 → 드래그 감도**에서 키보드와 별도로 70~130%를 선택할 수 있습니다. 새 기본값은 100%입니다. 이전 버전의 빠른 반응을 선호하면 130%로 설정하세요.

## 주행 테스트 결과

신규 물리에서 건조한 평지로 조건을 통일해 측정했습니다.

| 차량 | 0→200 km/h | 선회 중 평균 횡가속도 | 탈출 시 뒷바퀴 최대 슬립률 |
| --- | ---: | ---: | ---: |
| **Porsche 911 GT3 (992.2)** | **10.84초** | **1.43 g** | **4.55%** |
| Ferrari 296 GTB | 7.63초 | 1.31 g | 7.69% |
| McLaren 720S | 7.80초 | 1.31 g | 9.31% |
| Lamborghini Huracán STO | 8.96초 | 1.34 g | 7.99% |

선회 시험은 100 km/h에서 조향각 7°를 입력한 뒤 0.5~1초 구간을 측정했습니다. 탈출 시험은 TC를 끄고 90 km/h에서 3.8°로 조향한 뒤 네 차에 같은 구동력 7 kN을 요구했습니다. 슬립률이 낮을수록 이 조건에서 뒷바퀴가 덜 헛돕니다. 모든 수치는 게임 안에서 측정했으며 실제 차량의 성능 순위를 뜻하지 않습니다.

GT3의 0→100 km/h는 3.39초, 최고속도는 310.8 km/h였습니다. 신규 물리와 클래식 모두에서 GT3를 선택할 수 있습니다. 기존 차들의 기록은 유지됩니다. WebMCP에서는 `apex_start`에 `{"car":"porsche-911-gt3-992-2"}`를 전달하세요.

## 자료와 크레딧

- [포르쉐 911 GT3 PDK 공식 기술자료](https://pnr-prd2-pub2.newsroom.porsche.com/dam/jcr%3Aca1882c7-1588-4a2e-995c-fe19ef1281fc/pag-911-gt3-pdk-en.pdf)를 참고했습니다. 하중 배분, 타이어, 차동장치와 사운드는 게임용으로 조정했습니다.
- [2025 Porsche 911 GT3 (992-2)](https://sketchfab.com/3d-models/2025-porsche-911-gt3-992-2-1503f8d08f154ec7ab52f95a99c55134) · [Ddiaz Design](https://sketchfab.com/ddiaz-design) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). 게임용으로 메시와 텍스처를 압축하고 재질, 조명, 조향 및 휠 애니메이션을 수정했습니다. 변환 모델에도 같은 라이선스가 적용됩니다.
