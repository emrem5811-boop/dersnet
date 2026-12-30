// Ders Net — Etkileşimli Ders, Arama, YouTube ve Mini Test Uygulaması

const LESSONS = {
  5: {
    "Matematik": [
      {
        title: "Doğal Sayılar",
        desc: "Milyonlu sayıları okuma, yazma ve basamak değeri.",
        icon: "∑",
        tone: "",
        questions: [
          {
            q: "4 305 218 sayısında '3' rakamının basamak değeri kaçtır?",
            options: ["3 000", "30 000", "300 000", "3 000 000"],
            answer: 2
          },
          {
            q: "Aşağıdaki sayılardan hangisi en büyüktür?",
            options: ["5 090 120", "5 900 120", "5 009 999", "5 899 999"],
            answer: 1
          },
          {
            q: "350 + 420 işleminin sonucu kaçtır?",
            options: ["760", "770", "780", "790"],
            answer: 1
          }
        ]
      },
      {
        title: "Kesirler",
        desc: "Birim kesirler, denk kesirler ve kesirlerle toplama-çıkarma.",
        icon: "½",
        tone: "blue",
        questions: [
          {
            q: "Aşağıdaki kesirlerden hangisi 1/2'ye denktir?",
            options: ["2/6", "3/6", "4/6", "3/8"],
            answer: 1
          },
          {
            q: "2/7 + 3/7 işleminin sonucu kaçtır?",
            options: ["5/14", "5/7", "6/7", "1/7"],
            answer: 1
          },
          {
            q: "Bir bütünün 1/4'ü ile 2/4'ü toplanırsa kaçta kaçı elde edilir?",
            options: ["2/4", "3/4", "3/8", "4/4"],
            answer: 1
          }
        ]
      },
      {
        title: "Ondalık Gösterim",
        desc: "Onda birler, yüzde birler basamağı ve sıralama.",
        icon: "•",
        tone: "green",
        questions: [
          {
            q: "7/10 kesrinin ondalık gösterimi aşağıdakilerden hangisidir?",
            options: ["0,07", "0,7", "7,0", "7,1"],
            answer: 1
          },
          {
            q: "2,45 sayısında yüzde birler basamağındaki rakam kaçtır?",
            options: ["2", "4", "5", "0"],
            answer: 2
          },
          {
            q: "1,2 + 0,5 işleminin sonucu kaçtır?",
            options: ["1,7", "1,07", "0,17", "2,7"],
            answer: 0
          }
        ]
      }
    ],
    "Türkçe": [
      {
        title: "Sözcükte Anlam",
        desc: "Gerçek, mecaz ve terim anlamlı sözcükleri ayırt etme.",
        icon: "Aa",
        tone: "orange",
        questions: [
          {
            q: "Aşağıdaki cümlelerin hangisinde 'sıcak' sözcüğü mecaz anlamda kullanılmıştır?",
            options: ["Sıcak çay elimi yaktı.", "Bizi çok sıcak karşıladılar.", "Yazın hava çok sıcak olur.", "Sıcak suyu termosa koyduk."],
            answer: 1
          },
          {
            q: "'Üçgenin iç açıları toplamı 180 derecedir.' cümlesinde 'açı' sözcüğü hangi anlamdadır?",
            options: ["Mecaz anlam", "Terim anlam", "Yan anlam", "Eş anlam"],
            answer: 1
          },
          {
            q: "'Hızlı' sözcüğünün zıt anlamlısı aşağıdakilerden hangisidir?",
            options: ["Süratli", "Çabuk", "Yavaş", "Seri"],
            answer: 2
          }
        ]
      },
      {
        title: "Cümlede Anlam",
        desc: "Neden-sonuç, amaç-sonuç ve koşul cümleleri.",
        icon: "❝",
        tone: "",
        questions: [
          {
            q: "'Yağmur yağdığı için maç ertelendi.' cümlesi hangi anlam ilişkisine sahiptir?",
            options: ["Amaç-sonuç", "Neden-sonuç", "Koşul-sonuç", "Karşılaştırma"],
            answer: 1
          },
          {
            q: "Aşağıdakilerden hangisi bir amaç-sonuç cümlesidir?",
            options: ["Düzenli çalışırsan başarırsın.", "Sınavı kazanmak için çok çalıştı.", "Hava soğuduğu için montunu giydi.", "Düne göre bugün daha iyiyim."],
            answer: 1
          },
          {
            q: "'Ödevini bitirirsen dışarı çıkabilirsin.' cümlesi hangisine örnektir?",
            options: ["Koşul", "Benzetme", "Abartma", "Tanımlama"],
            answer: 0
          }
        ]
      }
    ],
    "Fen Bilimleri": [
      {
        title: "Güneş, Dünya ve Ay",
        desc: "Güneş'in yapısı, Ay'ın evreleri ve hareketleri.",
        icon: "☾",
        tone: "blue",
        questions: [
          {
            q: "Ay'ın Dünya etrafındaki bir tam turu yaklaşık kaç gün sürer?",
            options: ["7 gün", "14 gün", "27-29 gün", "365 gün"],
            answer: 2
          },
          {
            q: "Güneş, Dünya'ya göre neden daha küçük görünür?",
            options: ["Daha küçük olduğu için", "Çok uzakta olduğu için", "Kendi etrafında döndüğü için", "Işık yaymadığı için"],
            answer: 1
          },
          {
            q: "Aşağıdakilerden hangisi Ay'ın ana evrelerinden biridir?",
            options: ["Hilal", "Şişkin Ay", "Dolunay", "Yarım Küre"],
            answer: 2
          }
        ]
      },
      {
        title: "Canlılar Dünyası",
        desc: "Mikroskobik canlılar, mantarlar, bitkiler ve hayvanlar.",
        icon: "✿",
        tone: "green",
        questions: [
          {
            q: "Aşağıdakilerden hangisi kendi besinini kendi üretir?",
            options: ["Mantarlar", "Bitkiler", "Balıklar", "Bakterilerin tamamı"],
            answer: 1
          },
          {
            q: "Mantarlar neden bitki olarak sınıflandırılmaz?",
            options: ["Hareket ettikleri için", "Kendi besinlerini üretemedikleri için", "Toprakta yaşamadıkları için", "Çok büyük oldukları için"],
            answer: 1
          },
          {
            q: "Aşağıdakilerden hangisi omurgalı bir hayvandır?",
            options: ["Salyangoz", "Kelebek", "Kertenkele", "Ahtapot"],
            answer: 2
          }
        ]
      }
    ],
    "Sosyal Bilgiler": [
      {
        title: "Birey ve Toplum",
        desc: "Haklar, sorumluluklar ve çocuk hakları.",
        icon: "◎",
        tone: "orange",
        questions: [
          {
            q: "Aşağıdakilerden hangisi bir öğrencinin okulda sorumluluğudur?",
            options: ["Teneffüste oyun oynamak", "Derslere zamanında girmek", "Beslenme hakkı", "Güvenli ortamda okumak"],
            answer: 1
          },
          {
            q: "Bir olayın birden fazla nedeninin ve sonucunun olmasına ne denir?",
            options: ["Tek yönlülük", "Çok boyutluluk", "Gelenek", "Tarafsızlık"],
            answer: 1
          },
          {
            q: "Çocuk Haklarına Dair Sözleşme'ye göre kaç yaşına kadar herkes çocuktur?",
            options: ["12", "15", "18", "21"],
            answer: 2
          }
        ]
      }
    ],
    "İngilizce": [
      {
        title: "Hello!",
        desc: "Tanışma, ülke-millet adları ve ders programları.",
        icon: "En",
        tone: "blue",
        questions: [
          {
            q: "'Where are you from?' sorusuna en uygun cevap hangisidir?",
            options: ["I am ten years old.", "I am from Türkiye.", "I like maths.", "It is Monday."],
            answer: 1
          },
          {
            q: "Aşağıdakilerden hangisi bir okul dersidir?",
            options: ["Pencil", "Science", "Library", "Monday"],
            answer: 1
          },
          {
            q: "'How many languages do you speak?' sorusu neyi sorar?",
            options: ["Kaç yaşında olduğunu", "Kaç dil konuştuğunu", "Nerede yaşadığını", "Hangi dersi sevdiğini"],
            answer: 1
          }
        ]
      }
    ]
  },
  6: {
    "Matematik": [
      {
        title: "Doğal Sayılarla İşlemler",
        desc: "Üslü ifadeler, işlem önceliği ve dağılma özelliği.",
        icon: "xⁿ",
        tone: "",
        questions: [
          { q: "2³ + 3² işleminin sonucu kaçtır?", options: ["12", "15", "17", "18"], answer: 2 },
          { q: "12 + 8 ÷ 4 işleminin sonucu kaçtır?", options: ["5", "14", "16", "20"], answer: 1 },
          { q: "5 × (4 + 2) ifadesinin değeri kaçtır?", options: ["22", "26", "30", "40"], answer: 2 }
        ]
      },
      {
        title: "Çarpanlar ve Katlar",
        desc: "Bölünebilme kuralları, asal sayılar ve ortak bölen.",
        icon: "÷",
        tone: "blue",
        questions: [
          { q: "Aşağıdaki sayılardan hangisi asaldır?", options: ["9", "15", "17", "21"], answer: 2 },
          { q: "Hangi sayı hem 2'ye hem de 5'e kalansız bölünür?", options: ["15", "24", "30", "45"], answer: 2 },
          { q: "12 sayısının en büyük çarpanı kaçtır?", options: ["4", "6", "12", "24"], answer: 2 }
        ]
      }
    ],
    "Türkçe": [
      {
        title: "Sözcük Türleri",
        desc: "İsim, sıfat, zamir ve tamlamalar.",
        icon: "Aa",
        tone: "orange",
        questions: [
          { q: "'Kırmızı elbise' ifadesinde 'kırmızı' sözcüğünün türü nedir?", options: ["İsim", "Sıfat", "Zamir", "Fiil"], answer: 1 },
          { q: "Aşağıdakilerden hangisi kişi zamiridir?", options: ["Bu", "Onlar", "Güzel", "Ev"], answer: 1 },
          { q: "'Okulun bahçesi' nasıl bir isim tamlamasıdır?", options: ["Belirtili", "Belirtisiz", "Zincirleme", "Sıfat"], answer: 0 }
        ]
      }
    ],
    "Fen Bilimleri": [
      {
        title: "Güneş Sistemi ve Tutulmalar",
        desc: "Gezegenler, Güneş ve Ay tutulması.",
        icon: "☀",
        tone: "blue",
        questions: [
          { q: "Güneş Sistemi'ndeki en büyük gezegen hangisidir?", options: ["Mars", "Satürn", "Jüpiter", "Dünya"], answer: 2 },
          { q: "Güneş tutulması hangi Ay evresinde gerçekleşir?", options: ["Dolunay", "Yeni ay", "İlk dördün", "Son dördün"], answer: 1 },
          { q: "Aşağıdakilerden hangisi karasal (iç) gezegenlerdendir?", options: ["Venüs", "Uranüs", "Neptün", "Jüpiter"], answer: 0 }
        ]
      }
    ],
    "Sosyal Bilgiler": [
      {
        title: "Kültür ve Miras",
        desc: "İlk Türk devletleri, İpek Yolu ve kültürel miras.",
        icon: "⚑",
        tone: "orange",
        questions: [
          { q: "Türk adıyla kurulan ilk devlet hangisidir?", options: ["Hunlar", "Göktürkler", "Uygurlar", "Selçuklular"], answer: 1 },
          { q: "Tarihi ticaret yolu olan İpek Yolu hangi kıtaları birbirine bağlar?", options: ["Asya - Avrupa", "Afrika - Amerika", "Avrupa - Amerika", "Asya - Avustralya"], answer: 0 },
          { q: "Matbaayı kullanan ilk Türk devleti hangisidir?", options: ["Uygurlar", "Asya Hun", "Karahanlılar", "Gazneliler"], answer: 0 }
        ]
      }
    ],
    "İngilizce": [
      {
        title: "Life",
        desc: "Günlük rutinler, saatler ve tarih ifadeleri.",
        icon: "En",
        tone: "green",
        questions: [
          { q: "'I usually ____ up at 7 o'clock.' boşluğa hangisi gelir?", options: ["get", "gets", "getting", "got"], answer: 0 },
          { q: "'What time is it?' sorusunun cevabı hangisi olabilir?", options: ["It is sunny.", "It is half past two.", "It is Monday.", "In June."], answer: 1 },
          { q: "Hangi kelime hafta sonu günüdür?", options: ["Tuesday", "Wednesday", "Saturday", "Friday"], answer: 2 }
        ]
      }
    ]
  },
  7: {
    "Matematik": [
      {
        title: "Tam Sayılar",
        desc: "Negatif ve pozitif sayılarla toplama, çıkarma, çarpma ve bölme.",
        icon: "±",
        tone: "",
        questions: [
          { q: "(-8) + (+5) işleminin sonucu kaçtır?", options: ["-13", "-3", "+3", "+13"], answer: 1 },
          { q: "(-4) × (-6) işleminin sonucu kaçtır?", options: ["-24", "-10", "+10", "+24"], answer: 3 },
          { q: "(-2)³ işleminin sonucu kaçtır?", options: ["-8", "-6", "+6", "+8"], answer: 0 }
        ]
      },
      {
        title: "Rasyonel Sayılar",
        desc: "Sayı doğrusunda gösterim, sıralama ve işlemler.",
        icon: "a/b",
        tone: "blue",
        questions: [
          { q: "(-3/4) + (1/4) işleminin sonucu kaçtır?", options: ["-1", "-1/2", "1/2", "1"], answer: 1 },
          { q: "Hangi rasyonel sayı -1 ile 0 arasındadır?", options: ["-3/2", "-2/5", "1/3", "5/4"], answer: 1 },
          { q: "0,25 sayısının en sade rasyonel hali hangisidir?", options: ["1/2", "1/4", "1/5", "2/5"], answer: 1 }
        ]
      },
      {
        title: "Cebirsel İfadeler ve Denklemler",
        desc: "Benzer terimler, birinci dereceden bir bilinmeyenli denklemler.",
        icon: "x",
        tone: "green",
        questions: [
          { q: "3x + 5 = 20 denkleminde x kaçtır?", options: ["3", "4", "5", "6"], answer: 2 },
          { q: "2(x + 3) ifadesinin açılımı aşağıdakilerden hangisidir?", options: ["2x + 3", "2x + 6", "x + 6", "2x + 5"], answer: 1 },
          { q: "5x - 2x + 4x ifadesinin en sade hali nedir?", options: ["3x", "6x", "7x", "11x"], answer: 2 }
        ]
      }
    ],
    "Türkçe": [
      {
        title: "Fiillerde Anlam ve Kip",
        desc: "İş, oluş, durum fiilleri; haber ve dilek kipleri.",
        icon: "F",
        tone: "orange",
        questions: [
          { q: "'Yapraklar sarardı.' cümlesindeki fiilin anlam özelliği nedir?", options: ["İş (kılış)", "Durum", "Oluş", "Eylemsi"], answer: 2 },
          { q: "'Yarın sinemaya gideceğim.' cümlesi hangi kiple çekimlenmiştir?", options: ["Şimdiki zaman", "Gelecek zaman", "Gereklilik kipi", "İstek kipi"], answer: 1 },
          { q: "Aşağıdakilerden hangisi dilek kipidir?", options: ["Okuyor", "Geldi", "Çalışmalıyız", "Gider"], answer: 2 }
        ]
      },
      {
        title: "Zarflar (Belirteçler)",
        desc: "Durum, zaman, miktar, yer-yön ve soru zarfları.",
        icon: "»",
        tone: "",
        questions: [
          { q: "'Öğrenciler soruları hızlıca çözdü.' cümlesinde 'hızlıca' hangi zarf türüdür?", options: ["Zaman zarfı", "Durum zarfı", "Miktar zarfı", "Yer-yön zarfı"], answer: 1 },
          { q: "'Dün akşam film izledik.' cümlesinde zaman zarfı hangisidir?", options: ["Film", "İzledik", "Dün akşam", "Yoktur"], answer: 2 },
          { q: "'Çok konuştu.' cümlesinde 'çok' sözcüğü hangi zarftır?", options: ["Miktar zarfı", "Soru zarfı", "Yer-yön zarfı", "Durum zarfı"], answer: 0 }
        ]
      }
    ],
    "Fen Bilimleri": [
      {
        title: "Hücre ve Bölünmeler",
        desc: "Bitki-hayvan hücresi, mitoz ve mayoz bölünme.",
        icon: "◉",
        tone: "green",
        questions: [
          { q: "Aşağıdakilerden hangisi sadece bitki hücresinde bulunur?", options: ["Mitokondri", "Ribozom", "Kloroplast", "Çekirdek"], answer: 2 },
          { q: "Mitoz bölünme sonucunda kaç yeni hücre oluşur?", options: ["1", "2", "3", "4"], answer: 1 },
          { q: "Mayoz bölünme sonucunda kromozom sayısı nasıl değişir?", options: ["Aynı kalır", "İki katına çıkar", "Yarıya iner", "Dört katına çıkar"], answer: 2 }
        ]
      },
      {
        title: "Kuvvet ve Enerji",
        desc: "Kütle, ağırlık, iş ve enerji dönüşümleri.",
        icon: "⚡",
        tone: "blue",
        questions: [
          { q: "Aşağıdakilerden hangisi kütle birimidir?", options: ["Newton", "Kilogram", "Joule", "Metre"], answer: 1 },
          { q: "Hareket eden bir cismin sahip olduğu enerjiye ne denir?", options: ["Kinetik enerji", "Çekim potansiyel enerjisi", "Esneklik enerjisi", "Isı enerjisi"], answer: 0 },
          { q: "Fiziksel anlamda iş yapılabilmesi için ne gerekir?", options: ["Yalnızca kuvvet", "Yalnızca yer değiştirme", "Kuvvet ve kuvvet doğrultusunda yol", "Isı"], answer: 2 }
        ]
      }
    ],
    "Sosyal Bilgiler": [
      {
        title: "İletişim ve İnsan İlişkileri",
        desc: "Etkili iletişim, ben dili, sen dili ve medya.",
        icon: "✉",
        tone: "orange",
        questions: [
          { q: "'Geç kalınca endişelendim.' cümlesi hangi dile örnektir?", options: ["Sen dili", "Ben dili", "Emir dili", "Alaycı dil"], answer: 1 },
          { q: "Bir kişinin kendini karşısındakinin yerine koymasına ne denir?", options: ["Empati", "Ön yargı", "Kalıp yargı", "Bencillik"], answer: 0 },
          { q: "Aşağıdakilerden hangisi iletişimi olumlu etkiler?", options: ["Söz kesmek", "Göz teması kurmak", "Suçlamak", "Dinlememek"], answer: 1 }
        ]
      }
    ],
    "İngilizce": [
      {
        title: "Appearance and Personality",
        desc: "Dış görünüş, kişilik özellikleri ve karşılaştırmalar.",
        icon: "En",
        tone: "blue",
        questions: [
          { q: "'He always tells the truth.' cümlesine göre o nasıl biridir?", options: ["Selfish", "Honest", "Shy", "Clumsy"], answer: 1 },
          { q: "'My brother is ____ than me.' boşluğa hangisi gelir?", options: ["tall", "taller", "tallest", "more tall"], answer: 1 },
          { q: "'What does she look like?' sorusu neyi sorar?", options: ["Kişiliğini", "Dış görünüşünü", "Hobilerini", "Yaşını"], answer: 1 }
        ]
      }
    ]
  },
  8: {
    "Matematik": [
      {
        title: "Çarpanlar ve Katlar (EBOB-EKOK)",
        desc: "Asal çarpanlara ayırma, EBOB ve EKOK problemleri.",
        icon: "GCD",
        tone: "",
        questions: [
          { q: "12 ve 18 sayılarının EBOB'u kaçtır?", options: ["2", "3", "6", "36"], answer: 2 },
          { q: "6 ve 8 sayılarının EKOK'u kaçtır?", options: ["12", "18", "24", "48"], answer: 2 },
          { q: "Aralarında asal iki sayının EBOB'u kaçtır?", options: ["0", "1", "2", "Çarpımları"], answer: 1 }
        ]
      },
      {
        title: "Üslü ve Kareköklü İfadeler",
        desc: "Bilimsel gösterim, tam kare sayılar ve kök dışına çıkarma.",
        icon: "√x",
        tone: "blue",
        questions: [
          { q: "√72 sayısının a√b şeklindeki yazılışı hangisidir?", options: ["6√2", "4√3", "8√2", "3√8"], answer: 0 },
          { q: "2⁴ × 2³ işleminin sonucu kaçtır?", options: ["2⁷", "2¹²", "4⁷", "4¹²"], answer: 0 },
          { q: "Aşağıdakilerden hangisi tam kare sayıdır?", options: ["50", "64", "72", "90"], answer: 1 }
        ]
      }
    ],
    "Türkçe": [
      {
        title: "Fiilimsiler (Eylemsiler)",
        desc: "İsim-fiil, sıfat-fiil ve zarf-fiil ekleri.",
        icon: "F+",
        tone: "orange",
        questions: [
          { q: "'Kitap okumayı çok seviyorum.' cümlesinde 'okumayı' hangi fiilimsidir?", options: ["İsim-fiil", "Sıfat-fiil", "Zarf-fiil", "Çekimli fiil"], answer: 0 },
          { q: "'Koşan çocuk düştü.' cümlesindeki 'koşan' hangi fiilimsi türüdür?", options: ["İsim-fiil", "Sıfat-fiil", "Zarf-fiil", "Zarf"], answer: 1 },
          { q: "Aşağıdakilerden hangisi zarf-fiil ekidir?", options: ["-ma / -me", "-an / -en", "-ken", "-dık / -dik"], answer: 2 }
        ]
      }
    ],
    "Fen Bilimleri": [
      {
        title: "Mevsimler ve İklim",
        desc: "Eksen eğikliği, mevsim oluşumu ve hava olayları.",
        icon: "☁",
        tone: "blue",
        questions: [
          { q: "Mevsimlerin oluşmasının temel nedeni nedir?", options: ["Dünya'nın Güneş'e uzaklığı", "Eksen eğikliği ve yıllık hareket", "Ay'ın hareketi", "Günlük hareket"], answer: 1 },
          { q: "Kuzey Yarım Küre'de en uzun gündüz hangi tarihte yaşanır?", options: ["21 Mart", "21 Haziran", "23 Eylül", "21 Aralık"], answer: 1 },
          { q: "Geniş bölgelerde uzun yıllar boyunca etkili olan ortalamaya ne denir?", options: ["Hava olayı", "İklim", "Basınç", "Rüzgâr"], answer: 1 }
        ]
      }
    ],
    "Sosyal Bilgiler": [
      {
        title: "Bir Kahraman Doğuyor",
        desc: "Mustafa Kemal'in eğitim hayatı ve fikir dünyası.",
        icon: "★",
        tone: "orange",
        questions: [
          { q: "Mustafa Kemal'in 'Benim naciz vücudum...' diye başlayan sözü hangi şehirle özdeşleşir?", options: ["İzmir", "Ankara", "Selanik", "İstanbul"], answer: 1 },
          { q: "Mustafa Kemal'in ilk görev yeri neresidir?", options: ["Şam (5. Ordu)", "Trablusgarp", "Sofya", "Çanakkale"], answer: 0 },
          { q: "Osmanlı'da fikir akımlarından hangisi Türk milletini ön plana çıkarır?", options: ["Osmanlıcılık", "İslamcılık", "Türkçülük", "Batıcılık"], answer: 2 }
        ]
      }
    ],
    "İngilizce": [
      {
        title: "Friendship",
        desc: "Davet etme, kabul etme ve reddetme kalıpları.",
        icon: "En",
        tone: "green",
        questions: [
          { q: "'Would you like to join us?' davetine kabul cevabı hangisidir?", options: ["I'm sorry, I can't.", "Sure, that sounds awesome!", "Maybe later.", "I am busy."], answer: 1 },
          { q: "'What about watching a movie?' ne anlama gelir?", options: ["Film izlemeye ne dersin?", "Film ne zaman?", "Kim film izliyor?", "Hangi filmi sevdin?"], answer: 0 },
          { q: "'A true friend always ____ you.' boşluğa hangisi uygundur?", options: ["lies to", "supports", "ignores", "argues with"], answer: 1 }
        ]
      }
    ]
  }
};

let currentGrade = "5";
let currentSubject = "Matematik";
let activeQuiz = null;
let questionIndex = 0;
let selectedOption = null;
let checked = false;
let score = 0;

// DOM Elemanları
const gradeGrid = document.getElementById("gradeGrid");
const subjectTabs = document.getElementById("subjectTabs");
const searchInput = document.getElementById("searchInput");
const testGrid = document.getElementById("testGrid");
const emptyState = document.getElementById("emptyState");
const selectedGradeTitle = document.getElementById("selectedGradeTitle");
const allVideosLink = document.getElementById("allVideosLink");
const videoFeatureTitle = document.getElementById("videoFeatureTitle");
const yearEl = document.getElementById("year");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks") || document.querySelector(".nav-links");

// Quiz Dialog Elemanları
const quizDialog = document.getElementById("quizDialog");
const quizTitle = document.getElementById("quizTitle");
const quizProgressText = document.getElementById("quizProgressText");
const quizProgressBar = document.getElementById("quizProgressBar");
const quizBody = document.getElementById("quizBody");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionBtn = document.getElementById("nextQuestion");
const closeQuizBtn = document.getElementById("closeQuiz");

function buildYouTubeSearchUrl(grade, subject, topic = "") {
  const query = [ `${grade}. sınıf`, subject, topic, "konu anlatımı" ]
    .filter(Boolean)
    .join(" ");
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function updateVideoSection() {
  if (allVideosLink) {
    allVideosLink.href = buildYouTubeSearchUrl(currentGrade, currentSubject);
  }
  if (videoFeatureTitle) {
    videoFeatureTitle.textContent = `${currentGrade}. sınıf ${currentSubject} konu anlatımları`;
  }
}

function renderLessons() {
  if (!testGrid || !emptyState) return;
  const query = (searchInput?.value || "").trim().toLocaleLowerCase("tr");
  const lessons = LESSONS[currentGrade]?.[currentSubject] || [];
  const filtered = lessons.filter(item =>
    `${item.title} ${item.desc}`.toLocaleLowerCase("tr").includes(query)
  );

  if (selectedGradeTitle) {
    selectedGradeTitle.textContent = `${currentGrade}. sınıf`;
  }

  testGrid.innerHTML = "";
  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  filtered.forEach((lesson) => {
    const card = document.createElement("article");
    card.className = "lesson-card";
    const videoUrl = buildYouTubeSearchUrl(currentGrade, currentSubject, lesson.title);

    card.innerHTML = `
      <div class="lesson-top">
        <span class="lesson-icon ${lesson.tone}" aria-hidden="true">${lesson.icon}</span>
        <span class="lesson-type">${lesson.questions.length} SORULUK TEST</span>
      </div>
      <h3>${lesson.title}</h3>
      <p>${lesson.desc}</p>
      <div class="lesson-meta">
        <span>${currentGrade}. sınıf • ${currentSubject}</span>
        <div class="lesson-actions">
          <button class="small-action test-action" type="button">Testi aç</button>
          <a class="small-action video-action" href="${videoUrl}" target="_blank" rel="noopener noreferrer">Video ↗</a>
        </div>
      </div>
    `;

    card.querySelector(".test-action").addEventListener("click", () => openQuiz(lesson));
    testGrid.appendChild(card);
  });
}

function openQuiz(lesson) {
  if (!quizDialog) return;
  activeQuiz = lesson;
  questionIndex = 0;
  score = 0;
  renderQuestion();
  if (typeof quizDialog.showModal === "function") {
    quizDialog.showModal();
  } else {
    quizDialog.setAttribute("open", "");
  }
}

function renderQuestion() {
  if (!activeQuiz) return;
  selectedOption = null;
  checked = false;

  const total = activeQuiz.questions.length;
  const current = activeQuiz.questions[questionIndex];

  if (quizTitle) quizTitle.textContent = `${activeQuiz.title} testi`;
  if (quizProgressText) quizProgressText.textContent = `${questionIndex + 1} / ${total}`;
  if (quizProgressBar) quizProgressBar.style.width = `${((questionIndex + 1) / total) * 100}%`;
  if (quizFeedback) quizFeedback.textContent = "Bir seçenek belirle.";
  if (nextQuestionBtn) {
    nextQuestionBtn.disabled = true;
    nextQuestionBtn.innerHTML = 'Kontrol et <b aria-hidden="true">→</b>';
  }

  quizBody.innerHTML = `
    <p class="question-text">${current.q}</p>
    <div class="answer-list" role="radiogroup" aria-label="Cevap seçenekleri"></div>
  `;

  const answerList = quizBody.querySelector(".answer-list");
  current.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer-option";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      if (checked) return;
      selectedOption = idx;
      answerList.querySelectorAll(".answer-option").forEach(el => el.classList.remove("selected"));
      btn.classList.add("selected");
      if (nextQuestionBtn) nextQuestionBtn.disabled = false;
      if (quizFeedback) quizFeedback.textContent = "Hazırsan kontrol et.";
    });
    answerList.appendChild(btn);
  });
}

function handleNextOrCheck() {
  if (!activeQuiz) return;
  const total = activeQuiz.questions.length;
  const current = activeQuiz.questions[questionIndex];

  if (!checked) {
    if (selectedOption === null) return;
    checked = true;
    const optionButtons = quizBody.querySelectorAll(".answer-option");
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === current.answer) btn.classList.add("correct");
      else if (idx === selectedOption) btn.classList.add("wrong");
    });

    if (selectedOption === current.answer) {
      score++;
      if (quizFeedback) quizFeedback.textContent = "Harika! Doğru cevap.";
    } else {
      if (quizFeedback) quizFeedback.textContent = `Doğru cevap: ${current.options[current.answer]}`;
    }

    if (nextQuestionBtn) {
      nextQuestionBtn.innerHTML =
        questionIndex === total - 1
          ? 'Sonucu gör <b aria-hidden="true">→</b>'
          : 'Sonraki soru <b aria-hidden="true">→</b>';
    }
    return;
  }

  questionIndex++;
  if (questionIndex < total) {
    renderQuestion();
  } else {
    renderResult();
  }
}

function renderResult() {
  const total = activeQuiz.questions.length;
  const ratio = score / total;
  let message = "Konuyu bir kez daha tekrar edip tekrar dene!";
  if (ratio === 1) message = "Mükemmel! Tüm soruları doğru yanıtladın.";
  else if (ratio >= 0.66) message = "Çok iyi gidiyorsun! Küçük bir tekrarla tam yapabilirsin.";

  quizBody.innerHTML = `
    <div class="result-box">
      <div class="eyebrow muted" style="justify-content:center">TEST TAMAMLANDI</div>
      <div class="result-score">${score} / ${total}</div>
      <p>${message}</p>
      <button class="button button-primary" type="button" id="retryQuiz">Tekrar çöz</button>
    </div>
  `;
  if (quizFeedback) quizFeedback.textContent = "";
  if (nextQuestionBtn) nextQuestionBtn.classList.add("hidden");

  quizBody.querySelector("#retryQuiz").addEventListener("click", () => {
    if (nextQuestionBtn) nextQuestionBtn.classList.remove("hidden");
    questionIndex = 0;
    score = 0;
    renderQuestion();
  });
}

// Sınıf Seçimi
if (gradeGrid) {
  gradeGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".grade-card");
    if (!btn) return;
    currentGrade = btn.dataset.grade;
    gradeGrid.querySelectorAll(".grade-card").forEach(card => {
      const isActive = card === btn;
      card.classList.toggle("active", isActive);
      card.setAttribute("aria-pressed", String(isActive));
    });
    updateVideoSection();
    renderLessons();
  });
}

// Ders Sekmeleri
if (subjectTabs) {
  subjectTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".subject-tab");
    if (!btn) return;
    currentSubject = btn.dataset.subject;
    subjectTabs.querySelectorAll(".subject-tab").forEach(tab => {
      const isActive = tab === btn;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    updateVideoSection();
    renderLessons();
  });
}

// Arama
if (searchInput) {
  searchInput.addEventListener("input", renderLessons);
}

// Quiz Kontrol Düğmeleri
if (nextQuestionBtn) {
  nextQuestionBtn.addEventListener("click", handleNextOrCheck);
}
if (closeQuizBtn && quizDialog) {
  closeQuizBtn.addEventListener("click", () => {
    if (nextQuestionBtn) nextQuestionBtn.classList.remove("hidden");
    quizDialog.close();
  });
}
if (quizDialog) {
  quizDialog.addEventListener("click", (e) => {
    if (e.target === quizDialog) {
      if (nextQuestionBtn) nextQuestionBtn.classList.remove("hidden");
      quizDialog.close();
    }
  });
}

// Mobil Menü
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Yıl ve İlk Çizim
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
updateVideoSection();
renderLessons();


// --- Kalıcı Giriş / Kayıt Sistemi (localStorage) ---
const AUTH_USERS_KEY = "dersnet_users";
const AUTH_SESSION_KEY = "dersnet_session";

const authOverlay = document.getElementById("authOverlay");
const authForm = document.getElementById("authForm");
const authTabs = document.querySelectorAll(".auth-tab");
const nameField = document.getElementById("nameField");
const authName = document.getElementById("authName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authError = document.getElementById("authError");
const authSubmit = document.getElementById("authSubmit");
const userBadge = document.getElementById("userBadge");
const userGreeting = document.getElementById("userGreeting");
const logoutBtn = document.getElementById("logoutBtn");

let authMode = "login";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({
    name: user.name,
    email: user.email,
    loggedInAt: Date.now()
  }));
}

function clearSession() {
  localStorage.removeItem(AUTH_SESSION_KEY);
}

function showAuthError(msg) {
  if (!authError) return;
  authError.textContent = msg;
  authError.classList.remove("hidden");
}

function hideAuthError() {
  if (!authError) return;
  authError.textContent = "";
  authError.classList.add("hidden");
}

function applyAuthUI() {
  const session = getSession();
  if (session && session.email) {
    if (authOverlay) authOverlay.classList.add("hidden");
    document.body.classList.remove("auth-locked");
    if (userBadge) userBadge.classList.remove("hidden");
    if (userGreeting) {
      const displayName = (session.name || session.email.split("@")[0]).trim();
      userGreeting.textContent = `Merhaba, ${displayName}`;
    }
  } else {
    if (authOverlay) authOverlay.classList.remove("hidden");
    document.body.classList.add("auth-locked");
    if (userBadge) userBadge.classList.add("hidden");
  }
}

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    authMode = tab.dataset.authMode;
    hideAuthError();
    authTabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    if (authMode === "register") {
      nameField?.classList.remove("hidden");
      if (authPassword) authPassword.setAttribute("autocomplete", "new-password");
      if (authSubmit) authSubmit.innerHTML = 'Kayıt Ol <b aria-hidden="true">→</b>';
    } else {
      nameField?.classList.add("hidden");
      if (authPassword) authPassword.setAttribute("autocomplete", "current-password");
      if (authSubmit) authSubmit.innerHTML = 'Giriş Yap <b aria-hidden="true">→</b>';
    }
  });
});

if (authForm) {
  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    hideAuthError();

    const email = (authEmail?.value || "").trim().toLowerCase();
    const password = (authPassword?.value || "").trim();
    const name = (authName?.value || "").trim();

    if (!email || !email.includes("@")) {
      showAuthError("Lütfen geçerli bir e-posta adresi gir.");
      return;
    }
    if (password.length < 4) {
      showAuthError("Şifre en az 4 karakter olmalıdır.");
      return;
    }

    const users = getUsers();

    if (authMode === "register") {
      if (!name) {
        showAuthError("Lütfen adını ve soyadını gir.");
        return;
      }
      if (users.some((u) => u.email === email)) {
        showAuthError("Bu e-posta zaten kayıtlı. Giriş Yap sekmesini kullanabilirsin.");
        return;
      }
      const newUser = { name, email, password };
      users.push(newUser);
      saveUsers(users);
      setSession(newUser);
      authForm.reset();
      applyAuthUI();
    } else {
      const existing = users.find((u) => u.email === email);
      if (!existing) {
        showAuthError("Bu e-posta ile kayıt bulunamadı. Önce Kayıt Ol sekmesinden hesap oluştur.");
        return;
      }
      if (existing.password !== password) {
        showAuthError("Şifre hatalı. Lütfen tekrar dene.");
        return;
      }
      setSession(existing);
      authForm.reset();
      applyAuthUI();
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    clearSession();
    applyAuthUI();
  });
}

// İlk açılışta oturumu kontrol et
applyAuthUI();
