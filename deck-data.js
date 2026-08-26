/* ============================================================
   Deck data — John Snow, Broad Street 1854
   Source-supported content derived from slide images 1–5.
   ============================================================ */

const DECK = {
  title: "Sejarah epidemiologi: John Snow — Wabah Broad Street 1854",
  slides: [
    {
      id: "slide-01",
      number: 1,
      job: "orient",
      title: "Wabah Broad Street 1854 menandai lahirnya epidemiologi modern",
      image: "./assets/images/slide-01.png",
      alt: "Slide 1: Wabah Broad Street 1854 menandai lahirnya epidemiologi modern — garis waktu 31 Agu hingga 8 Sep 1854",
      milestones: [
        { date: "31 Agu 1854", label: "Kasus meningkat", note: "Angka kasus mulai melonjak; wabah sudah jelas menyebar di lingkungan sekitar Broad Street." },
        { date: "3 Sep",      label: "Snow menyelidiki", note: "Snow memulai penyelidikan lapangan — memetakan kasus, waktu, dan tempat tinggal korban." },
        { date: "7 Sep",      label: "Bukti disampaikan", note: "Snow menyampaikan temuannya kepada penjabat paroki; bukti spasial menunjuk pada satu sumber." },
        { date: "8 Sep",      label: "Pegangan pompa dilepas", note: "Intervensi kesehatan masyarakat: pegangan pompa Broad Street dilepas, wabah mulai surut." }
      ],
      takeaway: "Wabah dipahami lewat pola kasus, bukan hanya lewat teori."
    },
    {
      id: "slide-02",
      number: 2,
      job: "show evidence",
      title: "Kurva wabah menunjukkan lonjakan tajam pada 31 Agustus–2 September 1854",
      image: "./assets/images/slide-02.png",
      alt: "Slide 2: Kurva wabah menunjukkan lonjakan tajam pada 31 Agustus–2 September 1854",
      evidence: "Snow memfokuskan analisis pada 83 kematian awal — kematian yang terjadi dalam gelombang utama wabah, bukan kasus lanjutan yang terjadi kemudian.",
      takeaway: "waktu kejadian membantu Snow membedakan kasus primer dari penularan lanjut."
    },
    {
      id: "slide-03",
      number: 3,
      job: "show evidence",
      title: "Pemetaan kasus mengarah kuat pada pompa Broad Street",
      image: "./assets/images/slide-03.png",
      alt: "Slide 3: Pemetaan kasus mengarah kuat pada pompa Broad Street",
      filters: [
        { key: "pump-users",  label: "Highlight pengguna pompa",     classes: ["case-user"] },
        { key: "probable",     label: "Show kemungkinan pengguna",   classes: ["case-probable"] },
        { key: "non-users",    label: "Show bukan pengguna",         classes: ["case-nonuser"] }
      ],
      callout: "Kasus yang tinggal lebih dekat ke pompa lain dapat tetap mengambil air dari Broad Street.",
      takeaway: "pemetaan spasial memperkuat hipotesis bahwa air pompa menjadi sumber wabah."
    },
    {
      id: "slide-04",
      number: 4,
      job: "compare",
      title: "St. James Workhouse menjadi natural experiment yang memperkuat hipotesis Snow",
      image: "./assets/images/slide-04.png",
      alt: "Slide 4: St. James Workhouse menjadi natural experiment yang memperkuat hipotesis Snow",
      question: "Jika penghuni workhouse mengalami risiko yang sama dengan penduduk sekitar, berapa kematian yang Anda perkirakan?",
      options: [
        { value: "<25",    label: "< 25" },
        { value: "25–75",  label: "25–75" },
        { value: "≈100",   label: "≈100" },
        { value: ">150",   label: ">150" }
      ],
      expected: "≈100",
      answer: "Diperkirakan ≈100 kematian bila risiko sama dengan daerah sekitar. Faktanya hanya 5 kematian diamati — artinya ≈95 kematian dicegah oleh akses aman ke air yang tidak terkontaminasi.",
      takeaway: "perlindungan workhouse mendukung dugaan bahwa sumber risiko utama adalah air pompa."
    },
    {
      id: "slide-05",
      number: 5,
      job: "summarize",
      title: "Dari hipotesis ke tindakan: Snow membentuk cara kerja epidemiologi",
      image: "./assets/images/slide-05.png",
      alt: "Slide 5: Dari hipotesis ke tindakan: Snow membentuk cara kerja epidemiologi",
      steps: [
        { num: 1, label: "Amati kasus",     detail: "Snow mengumpulkan data kematian dan gejala dari korban untuk mengidentifikasi pola." },
        { num: 2, label: "Tentukan waktu",  detail: "Kurva wabah menunjukkan lonjakan tajam 31 Agustus–2 September — kasus primer terkonsentrasi di sini." },
        { num: 3, label: "Petakan lokasi",   detail: "Pemetaan spasial mengelompokkan korban di sekitar pompa Broad Street." },
        { num: 4, label: "Wawancarai warga", detail: "Snow menanyai penduduk tentang kebiasaan mengambil air — mengungkap perbedaan perilaku." },
        { num: 5, label: "Lakukan intervensi", detail: "Bukti disampaikan ke paroki; pegangan pompa dilepas pada 8 September." }
      ],
      legacy: [
        "Analisis orang-tempat-waktu",
        "Kerja lapangan berbasis bukti",
        "Pemetaan kasus",
        "Intervensi kesehatan masyarakat"
      ],
      takeaway: "kontribusi Snow bukan hanya temuannya, tetapi juga metode investigasinya."
    }
  ]
};