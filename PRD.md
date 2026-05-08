# PRD.md — HITL Cost Savings Calculator

## 1. Product Overview

**HITL Cost Savings Calculator** adalah aplikasi kalkulator interaktif yang digunakan untuk menghitung estimasi penghematan biaya proses penerjemahan ketika perusahaan menggunakan Globalizer.

Aplikasi ini membandingkan dua kondisi:

1. **Current Process**  
   Biaya saat ini ketika proses review terjemahan masih banyak dilakukan oleh manusia atau HITL.

2. **With Globalizer**  
   Biaya baru setelah Globalizer mengurangi sebagian besar kebutuhan review manusia.

Tujuan utama aplikasi ini adalah menampilkan estimasi:

- Current HITL Cost
- New HITL Cost with Globalizer
- Globalizer Usage Cost
- Total Cost with Globalizer
- Monthly Savings
- Cost Reduction Percentage
- Workflow Impact

---

## 2. Background

Dalam proses translation workflow, perusahaan biasanya membutuhkan review manusia untuk memastikan kualitas hasil terjemahan. Proses ini disebut **Human-in-the-loop atau HITL**.

Masalahnya, jika volume terjemahan besar, biaya review manusia bisa menjadi sangat mahal.

Globalizer membantu mengurangi kebutuhan review manusia dengan cara meningkatkan kualitas translation workflow, sehingga tidak semua kata perlu dicek ulang oleh manusia.

Aplikasi ini dibuat untuk membantu user memahami:

- Berapa biaya HITL saat ini
- Berapa biaya setelah memakai Globalizer
- Berapa banyak penghematan yang bisa didapat
- Berapa persen cost reduction yang terjadi
- Berapa banyak pekerjaan review manusia yang dapat dikurangi

---

## 3. Goals

Tujuan aplikasi:

1. Membantu user menghitung biaya HITL saat ini.
2. Membantu user menghitung biaya baru setelah memakai Globalizer.
3. Menampilkan estimasi penghematan bulanan.
4. Menampilkan persentase pengurangan biaya.
5. Menampilkan dampak terhadap workflow review manusia.
6. Menjadi sales/value calculator untuk menunjukkan manfaat Globalizer.

---

## 4. User Persona

### Primary User

**Business Owner / Operations Manager / Localization Manager**

User yang mengelola proses penerjemahan dalam skala besar dan ingin mengetahui potensi penghematan biaya.

### Secondary User

**Sales Team Globalizer**

Tim sales dapat menggunakan aplikasi ini untuk menjelaskan value Globalizer kepada calon customer secara visual dan mudah dipahami.

---

## 5. Main User Flow

User flow utama:

1. User membuka halaman calculator.
2. User mengisi jumlah kata terjemahan per bulan.
3. User mengatur persentase HITL saat ini.
4. User mengisi biaya review manusia per kata.
5. User mengatur persentase pengurangan HITL oleh Globalizer.
6. User mengisi harga Globalizer per kata.
7. Sistem menghitung semua hasil secara otomatis.
8. User melihat hasil pada card, tabel, dan visualisasi.

---

## 6. Flowchart Alur Sistem Utama

```mermaid
flowchart TD
    A([Mulai]) --> B[User membuka aplikasi HITL Cost Savings Calculator]
    B --> C[User mengisi parameter kalkulasi]
    C --> D{Validasi input}

    D -- Tidak valid --> E[Tampilkan pesan error]
    E --> C

    D -- Valid --> F[Ambil semua nilai input]
    F --> G[Hitung biaya HITL saat ini]
    G --> H[Hitung pengurangan HITL oleh Globalizer]
    H --> I[Hitung biaya HITL baru]
    I --> J[Hitung biaya penggunaan Globalizer]
    J --> K[Hitung total biaya baru]
    K --> L[Hitung monthly savings]
    L --> M[Hitung cost reduction]
    M --> N[Tampilkan hasil dalam card tabel dan visualisasi]
    N --> O([Selesai])
```

---

## 7. Flowchart UI / User Flow

```mermaid
flowchart TD
    A([Mulai]) --> B[User masuk ke halaman calculator]
    B --> C[User melihat panel input di sebelah kiri]
    C --> D[User mengisi Monthly Translation Volume]
    D --> E[User mengatur Current HITL Rate]
    E --> F[User mengisi Cost per HITL Word]
    F --> G[User mengatur Globalizer HITL Reduction]
    G --> H[User mengisi Globalizer Price per Word]
    H --> I[Sistem menghitung otomatis secara real time]
    I --> J[User melihat ringkasan hasil di card]
    J --> K[User melihat tabel cost comparison]
    K --> L[User melihat impact on workflow]
    L --> M[User memahami estimasi penghematan]
    M --> N([Selesai])
```

---

## 8. Flowchart Backend Logic

```mermaid
flowchart TD
    A([Mulai Perhitungan]) --> B[Terima input dari frontend]

    B --> C[Ambil monthlyVolume]
    C --> D[Ambil currentHitlRate]
    D --> E[Ambil costPerHitlWord]
    E --> F[Ambil globalizerHitlReduction]
    F --> G[Ambil globalizerPricePerWord]

    G --> H[Konversi persen ke desimal]
    H --> I[Hitung currentHitlWords]
    I --> J[Hitung currentHitlCost]
    J --> K[Hitung reducedHitlWords]
    K --> L[Hitung newHitlWords]
    L --> M[Hitung newHitlCost]
    M --> N[Hitung globalizerUsageCost]
    N --> O[Hitung totalCostWithGlobalizer]
    O --> P[Hitung monthlySavings]
    P --> Q[Hitung costReduction]
    Q --> R[Kirim hasil ke frontend]
    R --> S([Selesai])
```

---

## 9. Flowchart Validasi Input

```mermaid
flowchart TD
    A([Mulai Validasi]) --> B{Monthly Volume lebih dari 0}
    B -- Tidak --> C[Tampilkan error volume]
    B -- Ya --> D{Current HITL Rate antara 0 sampai 100}

    D -- Tidak --> E[Tampilkan error HITL rate]
    D -- Ya --> F{Cost per HITL Word lebih besar sama dengan 0}

    F -- Tidak --> G[Tampilkan error cost HITL]
    F -- Ya --> H{Globalizer Reduction antara 0 sampai 100}

    H -- Tidak --> I[Tampilkan error reduction]
    H -- Ya --> J{Globalizer Price lebih besar sama dengan 0}

    J -- Tidak --> K[Tampilkan error price]
    J -- Ya --> L[Input valid]
    L --> M([Lanjut perhitungan])
```

---

## 10. Input Parameters

| Field | Type | Description | Example |
|---|---|---|---|
| monthlyTranslationVolume | number | Jumlah kata yang diterjemahkan per bulan | 1000000 |
| currentHitlRate | number | Persentase kata yang perlu direview manusia saat ini | 20 |
| costPerHitlWord | number | Biaya review manusia per kata | 0.05 |
| globalizerHitlReduction | number | Persentase pengurangan HITL oleh Globalizer | 85 |
| globalizerPricePerWord | number | Harga Globalizer per kata | 0.003 |

---

## 11. Output Results

| Field | Description | Example |
|---|---|---|
| currentHitlWords | Jumlah kata yang saat ini direview manusia | 200000 |
| currentHitlCost | Biaya HITL saat ini | 10000 |
| reducedHitlWords | Jumlah kata review yang berhasil dikurangi | 170000 |
| newHitlWords | Sisa kata yang masih perlu direview | 30000 |
| newHitlCost | Biaya HITL baru | 1500 |
| globalizerUsageCost | Biaya penggunaan Globalizer | 3000 |
| totalCostWithGlobalizer | Total biaya baru setelah memakai Globalizer | 4500 |
| monthlySavings | Penghematan bulanan | 5500 |
| costReduction | Persentase pengurangan biaya | 55 |
| newHitlRate | Persentase HITL baru terhadap total volume | 3 |

---

## 12. Formula / Rumus Perhitungan

Misalnya:

```text
V = Monthly Translation Volume
R = Current HITL Rate
C = Cost per HITL Word
G = Globalizer HITL Reduction
P = Globalizer Price per Word
```

Karena `R` dan `G` berbentuk persen:

```text
R_decimal = R / 100
G_decimal = G / 100
```

### 12.1 Current HITL Words

```text
Current HITL Words = V × R_decimal
```

### 12.2 Current HITL Cost

```text
Current HITL Cost = Current HITL Words × C
```

### 12.3 Reduced HITL Words

```text
Reduced HITL Words = Current HITL Words × G_decimal
```

### 12.4 New HITL Words

```text
New HITL Words = Current HITL Words - Reduced HITL Words
```

Atau:

```text
New HITL Words = Current HITL Words × (1 - G_decimal)
```

### 12.5 New HITL Cost

```text
New HITL Cost = New HITL Words × C
```

### 12.6 Globalizer Usage Cost

```text
Globalizer Usage Cost = V × P
```

### 12.7 Total Cost with Globalizer

```text
Total Cost with Globalizer = New HITL Cost + Globalizer Usage Cost
```

### 12.8 Monthly Savings

```text
Monthly Savings = Current HITL Cost - Total Cost with Globalizer
```

### 12.9 Cost Reduction

```text
Cost Reduction = Monthly Savings / Current HITL Cost × 100%
```

### 12.10 New HITL Rate

```text
New HITL Rate = Current HITL Rate × (1 - G_decimal)
```

---

## 13. Example Calculation

Input:

```json
{
  "monthlyTranslationVolume": 1000000,
  "currentHitlRate": 20,
  "costPerHitlWord": 0.05,
  "globalizerHitlReduction": 85,
  "globalizerPricePerWord": 0.003
}
```

Step calculation:

```text
Current HITL Words = 1,000,000 × 20%
Current HITL Words = 200,000 words
```

```text
Current HITL Cost = 200,000 × $0.05
Current HITL Cost = $10,000
```

```text
Reduced HITL Words = 200,000 × 85%
Reduced HITL Words = 170,000 words
```

```text
New HITL Words = 200,000 - 170,000
New HITL Words = 30,000 words
```

```text
New HITL Cost = 30,000 × $0.05
New HITL Cost = $1,500
```

```text
Globalizer Usage Cost = 1,000,000 × $0.003
Globalizer Usage Cost = $3,000
```

```text
Total Cost with Globalizer = $1,500 + $3,000
Total Cost with Globalizer = $4,500
```

```text
Monthly Savings = $10,000 - $4,500
Monthly Savings = $5,500
```

```text
Cost Reduction = $5,500 / $10,000 × 100%
Cost Reduction = 55%
```

```text
New HITL Rate = 20% × 15%
New HITL Rate = 3%
```

---

## 14. JSON Input Schema

```json
{
  "monthlyTranslationVolume": 1000000,
  "currentHitlRate": 20,
  "costPerHitlWord": 0.05,
  "globalizerHitlReduction": 85,
  "globalizerPricePerWord": 0.003
}
```

---

## 15. JSON Output Schema

```json
{
  "currentProcess": {
    "monthlyWordVolume": 1000000,
    "hitlRate": 20,
    "hitlWords": 200000,
    "hitlCost": 10000
  },
  "withGlobalizer": {
    "hitlRate": 3,
    "hitlWords": 30000,
    "newHitlCost": 1500,
    "globalizerUsageCost": 3000,
    "totalCost": 4500
  },
  "savings": {
    "reducedHitlWords": 170000,
    "monthlySavings": 5500,
    "costReduction": 55
  }
}
```

---

## 16. Pseudocode

```text
START

INPUT monthlyVolume
INPUT currentHitlRate
INPUT costPerHitlWord
INPUT globalizerHitlReduction
INPUT globalizerPricePerWord

IF monthlyVolume <= 0 THEN
    SHOW "Monthly volume harus lebih dari 0"
    STOP
END IF

IF currentHitlRate < 0 OR currentHitlRate > 100 THEN
    SHOW "Current HITL rate harus di antara 0 sampai 100"
    STOP
END IF

IF costPerHitlWord < 0 THEN
    SHOW "Cost per HITL word tidak boleh negatif"
    STOP
END IF

IF globalizerHitlReduction < 0 OR globalizerHitlReduction > 100 THEN
    SHOW "Globalizer HITL reduction harus di antara 0 sampai 100"
    STOP
END IF

IF globalizerPricePerWord < 0 THEN
    SHOW "Globalizer price per word tidak boleh negatif"
    STOP
END IF

currentHitlRateDecimal = currentHitlRate / 100
globalizerHitlReductionDecimal = globalizerHitlReduction / 100

currentHitlWords = monthlyVolume * currentHitlRateDecimal
currentHitlCost = currentHitlWords * costPerHitlWord

reducedHitlWords = currentHitlWords * globalizerHitlReductionDecimal
newHitlWords = currentHitlWords - reducedHitlWords

newHitlCost = newHitlWords * costPerHitlWord
globalizerUsageCost = monthlyVolume * globalizerPricePerWord

totalCostWithGlobalizer = newHitlCost + globalizerUsageCost
monthlySavings = currentHitlCost - totalCostWithGlobalizer

IF currentHitlCost > 0 THEN
    costReduction = monthlySavings / currentHitlCost * 100
ELSE
    costReduction = 0
END IF

newHitlRate = currentHitlRate * (1 - globalizerHitlReductionDecimal)

DISPLAY currentHitlWords
DISPLAY currentHitlCost
DISPLAY reducedHitlWords
DISPLAY newHitlWords
DISPLAY newHitlCost
DISPLAY globalizerUsageCost
DISPLAY totalCostWithGlobalizer
DISPLAY monthlySavings
DISPLAY costReduction
DISPLAY newHitlRate

END
```

---

## 17. TypeScript Calculation Function

```ts
type CalculatorInput = {
  monthlyTranslationVolume: number;
  currentHitlRate: number;
  costPerHitlWord: number;
  globalizerHitlReduction: number;
  globalizerPricePerWord: number;
};

type CalculatorResult = {
  currentHitlWords: number;
  currentHitlCost: number;
  reducedHitlWords: number;
  newHitlWords: number;
  newHitlCost: number;
  globalizerUsageCost: number;
  totalCostWithGlobalizer: number;
  monthlySavings: number;
  costReduction: number;
  newHitlRate: number;
};

function calculateHitlSavings(input: CalculatorInput): CalculatorResult {
  const {
    monthlyTranslationVolume,
    currentHitlRate,
    costPerHitlWord,
    globalizerHitlReduction,
    globalizerPricePerWord,
  } = input;

  if (monthlyTranslationVolume <= 0) {
    throw new Error("Monthly translation volume must be greater than 0");
  }

  if (currentHitlRate < 0 || currentHitlRate > 100) {
    throw new Error("Current HITL rate must be between 0 and 100");
  }

  if (costPerHitlWord < 0) {
    throw new Error("Cost per HITL word cannot be negative");
  }

  if (globalizerHitlReduction < 0 || globalizerHitlReduction > 100) {
    throw new Error("Globalizer HITL reduction must be between 0 and 100");
  }

  if (globalizerPricePerWord < 0) {
    throw new Error("Globalizer price per word cannot be negative");
  }

  const currentHitlRateDecimal = currentHitlRate / 100;
  const globalizerHitlReductionDecimal = globalizerHitlReduction / 100;

  const currentHitlWords =
    monthlyTranslationVolume * currentHitlRateDecimal;

  const currentHitlCost =
    currentHitlWords * costPerHitlWord;

  const reducedHitlWords =
    currentHitlWords * globalizerHitlReductionDecimal;

  const newHitlWords =
    currentHitlWords - reducedHitlWords;

  const newHitlCost =
    newHitlWords * costPerHitlWord;

  const globalizerUsageCost =
    monthlyTranslationVolume * globalizerPricePerWord;

  const totalCostWithGlobalizer =
    newHitlCost + globalizerUsageCost;

  const monthlySavings =
    currentHitlCost - totalCostWithGlobalizer;

  const costReduction =
    currentHitlCost > 0
      ? (monthlySavings / currentHitlCost) * 100
      : 0;

  const newHitlRate =
    currentHitlRate * (1 - globalizerHitlReductionDecimal);

  return {
    currentHitlWords,
    currentHitlCost,
    reducedHitlWords,
    newHitlWords,
    newHitlCost,
    globalizerUsageCost,
    totalCostWithGlobalizer,
    monthlySavings,
    costReduction,
    newHitlRate,
  };
}
```

---

## 18. UI Structure

```text
HITLCostSavingsCalculator
├── MainLayout
│   ├── InputPanel
│   │   ├── HeaderBlock
│   │   │   ├── Logo
│   │   │   ├── Title
│   │   │   └── Tagline
│   │   ├── MonthlyTranslationVolumeCard (purple gradient)
│   │   │   ├── NumberInputWithStepper
│   │   │   └── VolumePresetChips (100K · 1M · 10M)
│   │   ├── CurrentHitlRateSlider (5%–70%)
│   │   ├── CostPerHitlWordSlider ($0.02–$0.15)
│   │   ├── GlobalizerHitlReductionSlider (25%–90%)
│   │   ├── GlobalizerPricePerWordSlider ($0.001–$0.01)
│   │   └── HowItWorksCard
│   │
│   └── ResultPanel
│       ├── ResultsHeader ("YOUR RESULTS")
│       ├── SummaryCardsGrid (3 × 2)
│       │   ├── CurrentHitlCostCard
│       │   ├── NewHitlCostCard
│       │   ├── GlobalizerUsageCostCard
│       │   ├── TotalCostCard
│       │   ├── MonthlySavingsCard (success-themed)
│       │   └── CostReductionCard (success-themed)
│       │
│       ├── CostComparisonTable
│       └── WorkflowImpactCard
│           ├── BarComparisonVisual
│           └── ReductionConfirmationBadge
│
└── ScaleSavingsBanner (full-width footer)
```

---

## 19. UI Requirements

### 19.1 Layout

Aplikasi menggunakan layout dua kolom:

1. **Left Panel**
   - Berisi input calculator
   - Berupa card dengan background putih
   - Memiliki slider dan input number

2. **Right Panel**
   - Berisi hasil kalkulasi
   - Berisi card-card hasil
   - Berisi cost comparison table
   - Berisi workflow impact card

### 19.2 Visual Style

Rekomendasi style:

```text
Background: #F8FAFC
Primary Color: #6366F1
Success Color: #10B981
Text Primary: #111827
Text Secondary: #6B7280
Card Background: #FFFFFF
Border Color: #E5E7EB
Border Radius: 16px sampai 24px
Shadow: soft shadow
```

### 19.3 Spacing

```text
Page Padding: 24px
Card Padding: 20px sampai 24px
Gap Between Cards: 16px
Input Gap: 20px
Section Gap: 24px
```

### 19.4 Typography

```text
Title: 20px sampai 24px, font weight 700
Section Title: 14px sampai 16px, font weight 600
Value Number: 24px sampai 32px, font weight 700
Description Text: 12px sampai 14px, font weight 400
Section Label (uppercase): 11px sampai 12px, font weight 600, letter-spacing 0.05em
```

### 19.5 Component Specifications

Spesifikasi visual berdasarkan referensi desain mockup:

**Header Block (top of Input Panel)**
- Logo Globalizer (huruf "G" stylized warna ungu) berdampingan dengan nama "Globalizer"
- Title: "HITL Cost Savings Calculator"
- Tagline: "See how much translation rework Globalizer can eliminate."

**Monthly Translation Volume Card**
- Background: gradient ungu (sekitar `#6366F1` → `#818CF8`), text putih
- Section label: "1. MONTHLY TRANSLATION VOLUME (WORD COUNT)"
- Number input besar dengan stepper arrow (atas/bawah) di kanan field, label "words / month" di sebelahnya
- Tiga preset chips horizontal di bawah input:

| Chip | Volume | Persona |
|---|---|---|
| 100K | 100,000 | Small Team |
| 1M | 1,000,000 | Mid Market (default) |
| 10M | 10,000,000 | Enterprise |

- Chip aktif: background putih solid, text ungu
- Chip nonaktif: background ungu transparan/border tipis, text putih

**Slider Inputs (4 slider)**
- Setiap section: nomor urut + label uppercase + help icon `(?)`
- Track ungu dengan thumb bulat ungu, value pill di sisi kanan
- Min/max value text muncul di bawah track (kiri & kanan)
- Range tiap slider:

| # | Slider | Min | Max | Default |
|---|---|---|---|---|
| 2 | Current HITL Rate | 5% | 70% | 20% |
| 3 | Cost per HITL Word | $0.02 | $0.15 | $0.05 |
| 4 | Globalizer HITL Reduction | 25% | 90% | 85% |
| 5 | Globalizer Price per Word | $0.001 | $0.01 | $0.003 |

**How It Works Card**
- Posisi: paling bawah Input Panel
- Background biru/ungu sangat muda, icon lightbulb di kiri
- Heading: "How it works"
- Body: "We calculate your current human-in-the-loop (HITL) costs and compare them to costs with Globalizer, which reduces the need for manual review and correction."

**Summary Cards (grid 3 × 2)**
- Setiap card: icon bulat di kiri atas, label uppercase kecil, value besar (24–32px font weight 700), sub-text "per month"
- 4 card biaya (Current HITL Cost, New HITL Cost, Globalizer Usage, Total Cost): icon background ungu muda, value warna gelap (`#111827`)
- 2 card success (Monthly Savings, Cost Reduction): icon background hijau muda (`#D1FAE5`), value warna hijau (`#10B981`)
- Icon mapping (saran):

| Card | Icon |
|---|---|
| Current HITL Cost | users / group |
| New HITL Cost with Globalizer | single user |
| Globalizer Usage Cost | database / stack |
| Total Cost with Globalizer | calculator |
| Monthly Savings | trending-up |
| Cost Reduction | percent |

**Cost Comparison Table**
- Header: METRIC | CURRENT PROCESS | WITH GLOBALIZER
- Cell pada kolom "With Globalizer" untuk metric biaya: text hijau
- Row "Monthly Savings" di-highlight dengan tint hijau muda
- Cell N/A untuk Current Process (mis. Globalizer Cost, Monthly Savings) ditampilkan sebagai "—"

**Workflow Impact Card**
- Visualisasi bar chart sederhana di sisi kiri:
  - Bar tinggi ungu = `currentHitlWords` (e.g. 200,000 words "Require human review today")
  - Badge "85% reduction" + arrow lengkung ke bar berikutnya
  - Bar pendek hijau = `newHitlWords` (e.g. 30,000 words "Require human review with Globalizer")
- Di bawah visualisasi: badge hijau dengan icon check:

```text
You eliminate review on {reducedHitlWords} words every month
```

**Scale Savings Banner (Footer)**
- Lebar penuh, di bawah Input Panel & Result Panel
- Icon roket di kiri + heading "Scale your savings as you scale"
- Sub-text: "All savings scale linearly with your translation volume. The more you translate, the more you save."
- Sisi kanan: ilustrasi grafik garis/bar menanjak dekoratif

---

## 20. Functional Requirements

### FR-001: Input Monthly Translation Volume

User dapat memasukkan jumlah kata yang diterjemahkan per bulan.

Validation:

```text
Value harus lebih dari 0
```

Example:

```text
1,000,000 words/month
```

---

### FR-002: Input Current HITL Rate

User dapat mengatur persentase HITL saat ini.

Validation:

```text
Minimum 0
Maximum 100
```

Example:

```text
20%
```

---

### FR-003: Input Cost per HITL Word

User dapat memasukkan biaya review manusia per kata.

Validation:

```text
Value tidak boleh negatif
```

Example:

```text
$0.05
```

---

### FR-004: Input Globalizer HITL Reduction

User dapat mengatur estimasi pengurangan kebutuhan HITL oleh Globalizer.

Validation:

```text
Minimum 0
Maximum 100
```

Example:

```text
85%
```

---

### FR-005: Input Globalizer Price per Word

User dapat memasukkan harga Globalizer per kata.

Validation:

```text
Value tidak boleh negatif
```

Example:

```text
$0.003
```

---

### FR-006: Real-Time Calculation

Sistem harus menghitung ulang hasil secara otomatis setiap kali user mengubah input.

---

### FR-007: Display Summary Cards

Sistem harus menampilkan card hasil utama:

1. Current HITL Cost
2. New HITL Cost with Globalizer
3. Globalizer Usage Cost
4. Total Cost with Globalizer
5. Monthly Savings
6. Cost Reduction

---

### FR-008: Display Cost Comparison Table

Sistem harus menampilkan tabel perbandingan:

| Metric | Current Process | With Globalizer |
|---|---|---|
| Monthly Word Volume | 1,000,000 | 1,000,000 |
| HITL Rate | 20% | 3% |
| Words Requiring HITL | 200,000 | 30,000 |
| HITL Cost | $10,000 | $1,500 |
| Globalizer Cost | - | $3,000 |
| Total Cost | $10,000 | $4,500 |
| Monthly Saving | - | $5,500 |

---

### FR-009: Display Workflow Impact

Sistem harus menampilkan dampak workflow:

```text
Before Globalizer:
200,000 words require human review

After Globalizer:
30,000 words require human review

Review reduction:
170,000 words eliminated every month
```

---

### FR-010: Volume Preset Chips

User dapat memilih volume preset dengan satu klik:

```text
100K  → Small Team
1M    → Mid Market (default selected)
10M   → Enterprise
```

Klik pada preset langsung mengisi field Monthly Translation Volume dan men-trigger kalkulasi ulang. Chip yang aktif harus dihighlight (background putih, text ungu); chip nonaktif tampil transparan.

---

### FR-011: Slider Range Bounds

Setiap slider memiliki range minimum dan maksimum yang ditampilkan di bawah track:

| Slider | Min | Max | Default |
|---|---|---|---|
| Current HITL Rate | 5% | 70% | 20% |
| Cost per HITL Word | $0.02 | $0.15 | $0.05 |
| Globalizer HITL Reduction | 25% | 90% | 85% |
| Globalizer Price per Word | $0.001 | $0.01 | $0.003 |

Slider tidak dapat di-drag di luar range. Jika ada manual input alternatif, tetap mengikuti validasi pada FR-001 sampai FR-005.

---

### FR-012: How It Works Info Card

Sistem menampilkan card edukasi singkat di bagian bawah Input Panel dengan icon lightbulb dan body text yang menjelaskan cara kerja kalkulator dalam 1–2 kalimat. Lihat copy di Section 19.5.

---

### FR-013: Workflow Impact Bar Visualization

Sistem menampilkan visualisasi bar chart yang membandingkan:

- Bar tinggi (ungu) — `currentHitlWords` dengan label "Require human review today"
- Badge "X% reduction" yang menampilkan `globalizerHitlReduction` di antara dua bar
- Bar pendek (hijau) — `newHitlWords` dengan label "Require human review with Globalizer"

Tinggi bar harus proporsional terhadap nilai numerik (skala relatif). Di bawah visualisasi, tampilkan badge konfirmasi hijau:

```text
You eliminate review on {reducedHitlWords} words every month
```

---

### FR-014: Help Tooltips on Input Labels

Setiap label slider input (FR-002 sampai FR-005) dilengkapi icon `(?)` yang menampilkan tooltip penjelasan ketika di-hover (desktop) atau di-tap (mobile/tablet). Tooltip menjelaskan arti metric secara non-teknis.

---

### FR-015: Scale Savings Banner

Sistem menampilkan banner full-width di footer dengan:

- Icon roket di kiri
- Heading: "Scale your savings as you scale"
- Sub-text: "All savings scale linearly with your translation volume. The more you translate, the more you save."
- Ilustrasi grafik dekoratif di sisi kanan

Banner bersifat statis (tidak interaktif), berfungsi sebagai value reinforcement.

---

## 21. Non-Functional Requirements

### Performance

Kalkulasi harus berjalan instan karena hanya menggunakan operasi matematika sederhana.

### Responsiveness

Aplikasi harus nyaman digunakan di:

- Desktop
- Tablet
- Mobile

### Usability

User harus bisa memahami hasil tanpa perlu pengetahuan teknis.

### Accuracy

Hasil harus konsisten dengan formula yang sudah ditentukan.

### Maintainability

Logic kalkulasi harus dipisahkan dari UI agar mudah dites dan dikembangkan.

---

## 22. Edge Cases

| Case | Expected Behavior |
|---|---|
| Monthly volume 0 | Tampilkan error |
| Current HITL rate 0% | Current HITL cost menjadi 0 |
| Current HITL rate 100% | Semua kata masuk proses HITL |
| Globalizer reduction 0% | Tidak ada pengurangan HITL |
| Globalizer reduction 100% | Tidak ada HITL words tersisa |
| Globalizer price 0 | Globalizer usage cost menjadi 0 |
| Monthly savings negatif | Tampilkan bahwa biaya baru lebih mahal |
| Current HITL cost 0 | Cost reduction menjadi 0 untuk menghindari division by zero |

---

## 23. Success Metrics

Aplikasi dianggap berhasil jika:

1. User dapat menghitung estimasi savings dengan mudah.
2. User dapat memahami perbedaan biaya lama dan biaya baru.
3. User dapat melihat dampak Globalizer terhadap workflow.
4. Sales team dapat menggunakan calculator ini untuk menjelaskan value Globalizer.
5. Hasil kalkulasi konsisten dengan rumus yang sudah ditentukan.

---

## 24. Summary

HITL Cost Savings Calculator adalah aplikasi sederhana tetapi penting untuk menunjukkan value Globalizer.

Logic utama aplikasi:

```text
Biaya Lama = Biaya review manusia saat ini

Biaya Baru = Sisa biaya review manusia + biaya Globalizer

Savings = Biaya Lama - Biaya Baru
```

Dengan aplikasi ini, user dapat melihat secara langsung berapa besar penghematan biaya dan pengurangan pekerjaan review manusia setelah menggunakan Globalizer.