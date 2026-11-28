import type { FaqItem } from "@/content/services";

/**
 * Ana sayfa içeriği.
 * ⚠️ Doğrulanamayan hiçbir iddia eklemeyin (köpek sayısı, ödül, puan, "en iyi" vb.).
 * Barkyard markası 2026'da kuruldu; Köpek Koleji geçmişi ayrı bir bilgi olarak anlatılır.
 */

export const whyPoints = [
  {
    title: "Köpeğe ve size özel değerlendirme",
    text: "Program hazır bir paketten seçilmez. Köpeğinizin yaşı, geçmişi ve yaşadığı ortam konuşulduktan sonra belirlenir.",
  },
  {
    title: "Sahibi sürecin içindedir",
    text: "Köpeğinizin öğrendiklerini sizinle birlikte tekrar ederiz. Eğitim sonrasında da desteğimiz devam eder.",
  },
  {
    title: "Tesisi randevuyla gezebilirsiniz",
    text: "Karar vermeden önce randevu alarak tesisimizi yakından tanıyabilir ve bizimle birlikte gezebilirsiniz.",
  },
  {
    title: "Süreç boyunca düzenli bilgi",
    text: "Konaklama, gündüz bakım ve eğitim süresince fotoğraf ve durum bilgisini siz sormadan paylaşırız.",
  },
];

export const facilityHighlights = [
  "Açık bahçe ve koşu alanı",
  "Korunaklı kapalı bölüm",
  "Köpeklere ayrılmış konaklama alanları",
  "Dikkat dağıtıcıların kontrol edildiği eğitim alanı",
];

export const howWeWork = [
  {
    title: "Tanışma ve değerlendirme",
    text: "Köpeğinizi ve ihtiyacınızı dinleriz. Size uygun bir program sunamayacaksak bunu ilk görüşmede söyleriz.",
  },
  {
    title: "Köpeğe uygun program",
    text: "Süre, içerik ve çalışma biçimi köpeğin durumuna göre belirlenir.",
  },
  {
    title: "Süreç ve takip",
    text: "Neyin iyi gittiğini, neyin üzerinde daha çok durulması gerektiğini düzenli olarak paylaşırız.",
  },
];

/** Ana sayfada gösterilen en önemli sorular. Tamamı /sss/ sayfasındadır. */
export const homeFaq: FaqItem[] = [
  {
    q: "Tesisi önceden gezebilir miyim?",
    a: "Evet, tesisimizi gezmenizi özellikle öneriyoruz. Randevu alarak, mümkünse köpeğinizle birlikte gelebilir ve tesisimizi beraber gezebiliriz.",
  },
  {
    q: "Aşıları eksik olan köpekleri kabul ediyor musunuz?",
    a: "Hayır. Aşı ve parazit uygulamalarının güncel olması tesisteki bütün köpeklerin sağlığı için zorunludur. Aşı takvimi devam ediyorsa uygun tarihi birlikte planlarız.",
  },
  {
    q: "Ücretler nasıl belirleniyor?",
    a: "Ücret; aldığınız hizmete ve süreye göre belirlenir. Pansiyon ve eğitim hizmetlerimizde büyük ve küçük ırk ayrımı yapmıyoruz; köpeğinizin ırkı veya boyutu fiyatı değiştirmez. İlgilendiğiniz hizmeti ve tarihleri WhatsApp'tan yazarsanız size bilgi veririz.",
  },
  {
    q: "Barkyard yeni bir marka. Neden güveneyim?",
    a: "Barkyard, köpek eğitimi alanında uzun yıllara dayanan bir birikimle kuruldu. Eğitmenimiz Emre Sönmez, yaklaşık 15 yıl boyunca Tarkan Özvardar ile birlikte çalışarak edindiği bilgi ve tecrübeyi bugün Barkyard'da sürdürüyor. FCI Doberman, Schnauzer ve Rottweiler ırk hakemi olan eğitmenimizle tanışmak ve tesisimizi gezmek için sizi randevuyla ağırlamaktan memnuniyet duyarız.",
  },
  {
    q: "Köpek gezdirme hizmetiniz var mı?",
    a: "Eve gelip köpek alma şeklinde ayrı bir gezdirme hizmetimiz yok. Köpeğinizin düzenli hareket ihtiyacı için gündüz bakım çoğu durumda daha uygun bir seçenek oluyor.",
  },
];
