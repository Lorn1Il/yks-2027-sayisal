/* ═══════════════════════════════════════════════════════════════
   AYARLAR VE KONULAR — 12. Sınıf Sayısal (TYT + AYT)
   Konu eklemek/çıkarmak için ilgili listeyi düzenle, sonra
   uygulamada Ayarlar → "Programı yeniden dağıt" de.
   w = konunun ağırlığı (kaç çalışma bloğu sürer, yaklaşık)
   ═══════════════════════════════════════════════════════════════ */
const PLAN = {
  owner: '12. Sınıf Sayısal',
  start: '2026-12-31',          // programın başladığı gün
  topicsEnd: '2027-05-02',      // bu tarihe kadar tüm konular biter
  reviewEnd: '2027-06-13',      // tekrar + yoğun deneme dönemi sonu
  examTYT: '2027-06-19',        // Cumartesi
  examAYT: '2027-06-20',        // Pazar
  blockMin: 60,                 // bir çalışma bloğunun önerilen süresi (dk)
  dailyGoalMin: 300,            // günlük hedef çalışma süresi (dk)

  /* Haftalık şablon: 0 = Pazar ... 6 = Cumartesi.
     Her eleman bir çalışma bloğu. 'sosyal' bloğu her hafta sırayla
     tarih → coğrafya → felsefe → din arasında döner. */
  week: {
    1: ['ayt_matematik', 'ayt_matematik', 'ayt_geometri', 'turkce'],   // Pazartesi: AYT Mat + Geo + Türkçe
    2: ['matematik', 'geometri', 'ayt_fizik', 'ayt_fizik'],            // Salı: TYT Mat/Geo + AYT Fizik
    3: ['ayt_kimya', 'ayt_kimya', 'ayt_biyoloji', 'turkce'],           // Çarşamba: AYT Kimya/Biyo + Türkçe
    4: ['fizik', 'kimya', 'biyoloji', 'ayt_matematik'],                // Perşembe: TYT Fen + AYT Mat
    5: ['ayt_fizik', 'ayt_kimya', 'ayt_biyoloji', 'sosyal'],           // Cuma: AYT Fen + TYT Sosyal
    6: ['deneme', 'ayt_matematik', 'ayt_geometri'],                    // Cumartesi: Deneme + AYT Mat/Geo
    0: ['turkce', 'matematik', 'ayt_biyoloji', 'sosyal']               // Pazar: TYT Türkçe/Mat + AYT Biyo + Sosyal
  }
};

/* Dersler: ad, sınav bölümü, sınavdaki soru sayısı */
const COURSES = {
  turkce:        { name: 'Türkçe',          exam: 'TYT', section: 'turkce', q: 40 },
  matematik:     { name: 'TYT Matematik',   exam: 'TYT', section: 'mat',    q: 30 },
  geometri:      { name: 'TYT Geometri',    exam: 'TYT', section: 'mat',    q: 10 },
  fizik:         { name: 'TYT Fizik',       exam: 'TYT', section: 'fen',    q: 7 },
  kimya:         { name: 'TYT Kimya',       exam: 'TYT', section: 'fen',    q: 7 },
  biyoloji:      { name: 'TYT Biyoloji',    exam: 'TYT', section: 'fen',    q: 6 },
  tarih:         { name: 'Tarih',           exam: 'TYT', section: 'sosyal', q: 5 },
  cografya:      { name: 'Coğrafya',        exam: 'TYT', section: 'sosyal', q: 5 },
  felsefe:       { name: 'Felsefe',         exam: 'TYT', section: 'sosyal', q: 5 },
  din:           { name: 'Din Kültürü',     exam: 'TYT', section: 'sosyal', q: 5 },
  ayt_matematik: { name: 'AYT Matematik',   exam: 'AYT', section: 'mat',    q: 30 },
  ayt_geometri:  { name: 'AYT Geometri',    exam: 'AYT', section: 'mat',    q: 10 },
  ayt_fizik:     { name: 'AYT Fizik',       exam: 'AYT', section: 'fizik',  q: 14 },
  ayt_kimya:     { name: 'AYT Kimya',       exam: 'AYT', section: 'kimya',  q: 13 },
  ayt_biyoloji:  { name: 'AYT Biyoloji',    exam: 'AYT', section: 'biyoloji', q: 13 }
};

/* Sınav bölümleri (deneme girişi için) */
const SECTIONS = {
  TYT: [
    { key: 'turkce', name: 'Türkçe',    q: 40 },
    { key: 'sosyal', name: 'Sosyal',    q: 20 },
    { key: 'mat',    name: 'Matematik', q: 40 },
    { key: 'fen',    name: 'Fen',       q: 20 }
  ],
  AYT: [
    { key: 'mat',      name: 'Matematik', q: 40 },
    { key: 'fizik',    name: 'Fizik',     q: 14 },
    { key: 'kimya',    name: 'Kimya',     q: 13 },
    { key: 'biyoloji', name: 'Biyoloji',  q: 13 }
  ]
};

const TOPICS = {
  turkce: [
    ['Sözcükte Anlam', 2], ['Söz Yorumu ve Deyim-Atasözü', 1], ['Cümlede Anlam', 2],
    ['Paragrafta Anlatım Teknikleri', 1], ['Paragrafta Ana Düşünce', 2], ['Paragrafta Yardımcı Düşünce', 2],
    ['Paragraf Yapısı (Akış, Bölme, Tamamlama)', 2], ['Ses Bilgisi', 1], ['Yazım Kuralları', 2],
    ['Noktalama İşaretleri', 2], ['Sözcük Yapısı (Kök, Ek)', 1], ['İsim ve Sıfat', 1],
    ['Zamir ve Zarf', 1], ['Edat, Bağlaç, Ünlem', 1], ['Fiiller: Kip, Kişi, Ek Fiil', 2],
    ['Fiilimsiler', 1], ['Fiilde Çatı', 1], ['Cümlenin Ögeleri', 2], ['Cümle Türleri', 1],
    ['Anlatım Bozuklukları', 1]
  ],
  matematik: [
    ['Temel Kavramlar', 2], ['Sayı Basamakları', 1], ['Bölme ve Bölünebilme', 2], ['EBOB - EKOK', 1],
    ['Rasyonel Sayılar', 1], ['Basit Eşitsizlikler', 1], ['Mutlak Değer', 1], ['Üslü Sayılar', 2],
    ['Köklü Sayılar', 2], ['Çarpanlara Ayırma', 2], ['Oran - Orantı', 1], ['Denklem Çözme', 1],
    ['Sayı Problemleri', 2], ['Kesir ve Yaş Problemleri', 1], ['Yüzde, Kâr - Zarar Problemleri', 2],
    ['Karışım Problemleri', 1], ['Hareket Problemleri', 2], ['İşçi ve Havuz Problemleri', 1],
    ['Grafik ve Tablo Problemleri', 1], ['Rutin Olmayan Problemler', 2], ['Kümeler ve Kartezyen Çarpım', 1],
    ['Mantık', 1], ['Fonksiyonlar', 2], ['Permütasyon ve Kombinasyon', 2], ['Olasılık', 2], ['Veri ve İstatistik', 1]
  ],
  geometri: [
    ['Doğruda ve Üçgende Açılar', 2], ['Dik Üçgen ve Pisagor', 1], ['İkizkenar ve Eşkenar Üçgen', 1],
    ['Açıortay ve Kenarortay', 1], ['Üçgende Eşlik ve Benzerlik', 2], ['Üçgende Alan', 2],
    ['Çokgenler', 1], ['Dörtgenler: Paralelkenar, Eşkenar Dörtgen', 1],
    ['Dörtgenler: Dikdörtgen, Kare, Yamuk, Deltoid', 2], ['Katı Cisimler (Temel)', 1]
  ],
  fizik: [
    ['Fizik Bilimine Giriş', 1], ['Madde ve Özellikleri', 1], ['Hareket', 2],
    ['Kuvvet ve Newton Yasaları', 2], ['İş, Güç, Enerji', 2], ['Isı, Sıcaklık ve Genleşme', 2],
    ['Basınç', 2], ['Kaldırma Kuvveti', 1], ['Elektrostatik', 1], ['Elektrik Akımı ve Devreler', 2],
    ['Manyetizma', 1], ['Dalgalar', 2], ['Optik: Aydınlanma, Gölge, Aynalar', 2],
    ['Optik: Kırılma, Mercekler, Renkler', 2]
  ],
  kimya: [
    ['Kimya Bilimi', 1], ['Atom ve Periyodik Sistem', 2], ['Kimyasal Türler Arası Etkileşimler', 2],
    ['Maddenin Halleri', 2], ['Doğa ve Kimya', 1], ['Kimyanın Temel Kanunları ve Mol', 2],
    ['Kimyasal Tepkimeler ve Hesaplamalar', 2], ['Karışımlar', 2], ['Asitler, Bazlar ve Tuzlar', 2],
    ['Kimya Her Yerde', 1]
  ],
  biyoloji: [
    ['Canlıların Ortak Özellikleri', 1], ['Temel Bileşenler (İnorganik/Organik)', 2],
    ['Hücre ve Organeller', 2], ['Hücre Zarından Madde Geçişi', 1], ['Canlıların Sınıflandırılması', 2],
    ['Mitoz ve Mayoz Bölünme', 2], ['Eşeysiz ve Eşeyli Üreme', 1], ['Kalıtım', 3],
    ['Ekosistem Ekolojisi ve Çevre Sorunları', 2]
  ],
  tarih: [
    ['Tarih ve Zaman', 1], ['İnsanlığın İlk Dönemleri', 1], ['Orta Çağ\'da Dünya', 1],
    ['İlk ve Orta Çağlarda Türk Dünyası', 1], ['İslam Medeniyetinin Doğuşu', 1],
    ['İlk Türk-İslam Devletleri ve Selçuklu', 2], ['Beylikten Devlete Osmanlı', 1],
    ['Dünya Gücü Osmanlı', 2], ['Değişim Çağında Avrupa ve Osmanlı', 1],
    ['Uluslararası İlişkilerde Denge', 1], ['XX. Yüzyıl Başlarında Osmanlı', 1],
    ['Milli Mücadele', 2], ['Atatürkçülük ve Türk İnkılabı', 2]
  ],
  cografya: [
    ['Doğa, İnsan ve Dünya\'nın Şekli', 1], ['Dünya\'nın Hareketleri ve Coğrafi Konum', 1],
    ['Harita Bilgisi', 2], ['Atmosfer, Sıcaklık ve İklimler', 2], ['Basınç, Rüzgar, Nem ve Yağış', 1],
    ['İç ve Dış Kuvvetler', 2], ['Su, Toprak ve Bitki Örtüsü', 1], ['Nüfus, Göç ve Yerleşme', 2],
    ['Türkiye\'nin Yer Şekilleri ve İklimi', 2], ['Bölgeler, Ulaşım ve Doğal Afetler', 1]
  ],
  felsefe: [
    ['Felsefeyi Tanıma ve Düşünme', 1], ['Varlık Felsefesi', 1], ['Bilgi Felsefesi', 2],
    ['Bilim Felsefesi', 1], ['Ahlak ve Din Felsefesi', 1], ['Siyaset ve Sanat Felsefesi', 1],
    ['Felsefe Tarihi (MÖ 6. yy - 20. yy)', 2]
  ],
  din: [
    ['Bilgi ve İnanç', 1], ['Din, İslam ve İbadet', 1], ['Gençlik ve Değerler', 1],
    ['Allah-İnsan İlişkisi ve Hz. Muhammed', 1], ['Vahiy, Akıl ve Yorumlar', 1],
    ['Din, Kültür, Medeniyet ve Ahlak', 1]
  ],
  ayt_matematik: [
    ['Polinomlar', 3], ['İkinci Dereceden Denklemler ve Karmaşık Sayılar', 3],
    ['İkinci Dereceden Eşitsizlikler', 2], ['Parabol', 3],
    ['Fonksiyonlarda Uygulamalar', 3], ['Trigonometri I (Birim Çember, Özdeşlikler)', 3],
    ['Trigonometri II (Toplam-Fark, Yarım Açı, Denklemler)', 4],
    ['Logaritma', 3], ['Diziler (Aritmetik ve Geometrik)', 2],
    ['Limit ve Süreklilik', 3], ['Türev Alma Kuralları', 3],
    ['Türevin Geometrik Yorumu', 3], ['Artan-Azalan, Ekstremum, Maks-Min', 4],
    ['İntegral ve Belirsiz İntegral', 3], ['Belirli İntegral ve Alan', 4],
    ['Sayma, Binom ve Olasılık', 2]
  ],
  ayt_geometri: [
    ['Üçgende Benzerlik ve Alan (İleri)', 2], ['Dörtgenler ve Çokgenler (İleri)', 2],
    ['Çemberde Açı', 2], ['Çemberde Uzunluk', 3], ['Dairede Alan', 2],
    ['Noktanın Analitik İncelenmesi', 2], ['Doğrunun Analitik İncelenmesi', 3],
    ['Dönüşüm Geometrisi', 2], ['Çemberin Analitiği', 3],
    ['Katı Cisimler (Prizma, Piramit, Silindir, Koni, Küre)', 3]
  ],
  ayt_fizik: [
    ['Vektörler ve Bağıl Hareket', 2], ['Newton\'un Hareket Yasaları', 2],
    ['Bir Boyutta Sabit İvmeli Hareket', 2], ['Atışlar', 3],
    ['İş, Güç ve Enerji', 2], ['İtme ve Çizgisel Momentum', 3],
    ['Tork ve Denge', 3], ['Kütle ve Ağırlık Merkezi', 2], ['Basit Makineler', 2],
    ['Elektriksel Kuvvet ve Alan', 2], ['Elektriksel Potansiyel ve İş', 2],
    ['Düzgün Elektrik Alan ve Sığa', 2], ['Manyetik Alan ve Kuvvet', 3],
    ['Elektromanyetik İndüksiyon', 3], ['Alternatif Akım ve Transformatörler', 2],
    ['Çembersel Hareket ve Kepler Yasaları', 4], ['Basit Harmonik Hareket', 3],
    ['Dalga Mekaniği (Girişim, Kırınım, Doppler)', 3],
    ['Atom Fiziği ve Radyoaktivite', 2], ['Modern Fizik ve Uygulamaları', 3]
  ],
  ayt_kimya: [
    ['Modern Atom Teorisi', 3], ['Periyodik Sistem ve Yükseltgenme Basamakları', 2],
    ['Gazlar', 4], ['Sıvı Çözeltiler ve Çözünürlük', 4],
    ['Kimyasal Tepkimelerde Enerji', 3], ['Kimyasal Tepkimelerde Hız', 3],
    ['Kimyasal Tepkimelerde Denge', 3], ['Asit-Baz Dengesi ve Titrasyon', 4],
    ['Çözünürlük Dengesi (Kçç)', 3], ['Redoks ve Elektrokimyasal Piller', 4],
    ['Elektroliz', 2], ['Karbon Kimyasına Giriş', 2],
    ['Organik Bileşikler: Hidrokarbonlar', 4],
    ['Organik Bileşikler: Fonksiyonel Gruplar', 4],
    ['Enerji Kaynakları ve Bilimsel Gelişmeler', 1]
  ],
  ayt_biyoloji: [
    ['Sinir Sistemi', 3], ['Endokrin Sistem', 2], ['Duyu Organları', 2],
    ['Destek ve Hareket Sistemi', 2], ['Sindirim Sistemi', 2],
    ['Dolaşım ve Bağışıklık Sistemi', 3], ['Solunum Sistemi', 2],
    ['Üriner Sistem', 2], ['Üreme Sistemi ve Embriyonik Gelişim', 2],
    ['Komünite ve Popülasyon Ekolojisi', 2],
    ['Genden Proteine (Nükleik Asitler, Protein Sentezi)', 4],
    ['Canlılarda Enerji Dönüşümleri (ATP, Fotosentez, Kemosentez)', 4],
    ['Hücresel Solunum', 3], ['Bitki Biyolojisi', 4],
    ['Canlılar ve Çevre', 1]
  ]
};
