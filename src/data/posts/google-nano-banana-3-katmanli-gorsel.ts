import type { BlogPostItem } from "../blogIndex";

const post: BlogPostItem = {
  "slug": "google-nano-banana-3-katmanli-gorsel",
  "tag": "GÖRSEL AI & MİMARİ",
  "category": "llm",
  "title": "Google Nano Banana 3: Tek Görseli 6 Şeffaf Katmana Bölen Model",
  "excerpt": "Google'ın bugün tanıttığı Nano Banana 3, düz görselleri 3-6 ayrı şeffaf PNG katmanına ve canlı düzenlenebilir SVG metinlere ayırıyor. Ön plandaki nesne taşındığında arkasındaki boşluk otomatik tamamlanıyor.",
  "date": "9 Ara 2026",
  "isoDate": "2026-12-09",
  "readTime": "4 dk okuma",
  "imageUrl": "/blog/google-nano-banana-3-katmanli-gorsel.png",
  "metrics": [
    {
      "label": "KATMAN AYRIŞTIRMA",
      "val": "3-6 Şeffaf PNG + Canlı SVG"
    },
    {
      "label": "ÇÖZÜNÜRLÜK & KONTROL",
      "val": "1K-2K Doğal · 8K Yükseltme · HEX"
    }
  ],
  "content": [
    "Yapay zekaya bir görsel çizdirip sadece köşedeki yazıyı düzeltmek için aynı komutu 15 kere baştan denemekten gerçekten bıkmıştım.  Google bugün **Nano Banana 3** modelini duyurdu ve sonunda üretim tarafında olması gereken adımı attı.  Model, tek parça düz bir görseli alıp arka plan, nesneler, grafik öğeler ve metin olarak 3-6 ayrı şeffaf PNG katmanına bölebiliyor",
    "Bugüne kadar piyasadaki görsel üretim araçlarının en büyük eksiği çıktıların tek bir düz piksel yığını olmasıydı.  Bir e-ticaret bannerında sadece fiyat etiketini değiştirmek veya ürünü biraz sola kaydırmak istediğinizde tüm sahneyi yeniden üretmek zorunda kalıyordunuz.  Her yeni denemede ışık, arka plan veya ürünün kendi formu bozuluyordu.  Nano Banana 3 bu döngüyü doğrudan mimari katmanında kırıyor",
    "Yeni model bir görseli katmanlara ayırdığında yalnızca nesneleri kesmekle kalmıyor, öndeki objenin arkasında kalan görünmez arka plan piksellerini de otomatik olarak tamamlıyor.  Yani masanın üzerindeki bir şişeyi sağa çektiğinizde arkasında siyah bir boşluk kalmıyor.  Ek olarak model, **true RGBA** şeffaflık kanalıyla gerçek transparan arka plan üretiyor ve dekupe için ekstra araç kullanma ihtiyacını ortadan kaldırıyor",
    "Yazılım ve ürün ekipleri için en dikkat çekici kısım ise API tarafında gelen katmanlı SVG desteği oldu.  Nano Banana 3, içinde vektör şekillerle birlikte canlı düzenlenebilir metin taşıyan SVG dosyaları çıkarabiliyor.  Görseldeki metni yerelleştirmek, fiyatı güncellemek veya fontu değiştirmek istediğinizde sahnedeki gölge ve ışık bozulmadan doğrudan metin katmanını düzenleyebiliyorsunuz.  Marka rehberine uymak için doğrudan HEX renk kodu ve font ailesi adı vermek de mümkün",
    "Teknik tarafa baktığımızda yerel olarak 1K ve 2K çözünürlükte üretim yapan model, çıktıları 4K ve 8K seviyesine yükseltebiliyor.  Sadece tek bir bölgeyi hedeflemek için metin komutu, eskiz çizimi, alan işaretleme veya sert maske (hard mask) verilebiliyor ve sahnenin geri kalanı piksel düzeyinde korunuyor.  Google bu modeli Gemini uygulaması, Google AI Studio, Google Pics, Google Flow, Google Antigravity ve Gemini API üzerinden erişime açarken her çıktıya **SynthID** ve C2PA içerik imzası ekliyor",
    "Normalde bir e-ticaret görseli, uygulama ikonu veya kampanya afişi çıkardığımızda işin yarısı Photoshop ve Canva içinde dekupe temizlemekle, renk kodu tutturmakla ve ufak metin revizeleriyle geçiyordu.  Katman kontrolü ve canlı metin doğrudan görsel üretim modelinin içine girdiğine göre tasarım yazılımlarının yıllardır sattığı temel avantaj hızla eriyor.  Görsel üretimini seri üretime bağlayan ekipler için asıl fark bundan sonra bu katmanlı API çıktılarında ortaya çıkacak"
  ],
  "translations": {
    "en": {
      "tag": "VISUAL AI & ARCHITECTURE",
      "title": "Google Nano Banana 3 Splits Flat Images Into 6 Live Layers",
      "excerpt": "Google's Nano Banana 3 breaks the single-image reroll trap by decomposing scenes into 3-6 transparent RGBA PNG layers, live editable SVG text, and automatic background inpainting.",
      "date": "Dec 9, 2026",
      "readTime": "4 min read",
      "metrics": [
        {
          "label": "LAYER DECOMPOSITION",
          "val": "3-6 Alpha PNGs + Live SVG"
        },
        {
          "label": "RESOLUTION & BRANDING",
          "val": "1K-2K Native · 8K Upscale · HEX"
        }
      ],
      "content": [
        "Every team using image generation hits the same wall within five minutes: you like the composition, you just want to fix one corner label, and you end up rerolling the entire prompt fifteen times.  Today Google announced **Nano Banana 3**, and it finally addresses the structural flaw behind that loop.  Instead of locking everything into a flat raster file, the model splits an image into 3-6 full-canvas transparent PNG layers",
        "Flat pixel outputs made generative visuals hard to drop into real product workflows.  If an e-commerce banner needed a price update or a product moved slightly to the left, the entire lighting setup and subject geometry shifted on the next generation.  Nano Banana 3 separates background, graphics, individual objects, and text into discrete assets.  Teams can move, swap, or hide single layers without regenerating the rest of the frame",
        "When you pull a foreground object aside, the model automatically inpaints the hidden background pixels behind it.  It also outputs native **RGBA transparency** channels rather than fake checkerboard backgrounds, which removes the manual cutout step for product shots, stickers, icons, and game sprites.  For teams shipping daily catalog updates, cutting manual masking out of the pipeline saves hours on every batch",
        "The bigger shift for developers lives in the API: layered SVG export with live editable text.  Rather than baking letters into pixels, **Nano Banana 3** separates vector shapes from text nodes so copy changes, currency updates, and localization happen directly in code or design tools while shadows and scene lighting stay intact.  Brand teams can also enforce exact HEX color codes and named font families directly in the generation request",
        "On resolution and targeted edits, the model renders natively at 1K and 2K and upscales up to 4K and 8K.  Users can isolate specific regions using text instructions, rough sketches, area annotations, or binary hard masks while leaving surrounding pixels untouched.  Google is rolling it out across the Gemini app, Google AI Studio, Google Pics, Google Flow, Google Antigravity, and the Gemini API, with SynthID watermarking and C2PA Content Credentials embedded by default",
        "For years, the strongest defense for traditional subscription design suites was layer control and quick text revisions.  Once the underlying image model natively handles alpha isolation, background completion, HEX brand matching, and editable SVG layers via API, repetitive campaign assembly moves straight into automated pipelines.  Design teams still own taste and art direction, while the manual cleanup tax drops sharply"
      ]
    },
    "de": {
      "tag": "BILD-KI & ARCHITEKTUR",
      "title": "Google Nano Banana 3 zerlegt Bilder in 6 transparente Ebenen",
      "excerpt": "Googles neues Modell Nano Banana 3 teilt flache Bilder in 3-6 transparente RGBA-PNG-Ebenen und bearbeitbare SVG-Texte auf, inklusive automatischer Hintergrund-Vervollständigung.",
      "date": "9. Dez. 2026",
      "readTime": "4 Min. Lesezeit",
      "metrics": [
        {
          "label": "EBENEN-ZERLEGUNG",
          "val": "3-6 Alpha-PNGs + Live-SVG"
        },
        {
          "label": "AUFLÖSUNG & KONTROLLE",
          "val": "1K-2K Nativ · 8K Upscale · HEX"
        }
      ],
      "content": [
        "Jedes Team in der Bildproduktion kennt dieses Problem: Die Komposition passt, nur eine kleine Beschriftung in der Ecke muss geändert werden, und am Ende generiert man das gesamte Motiv fünfzehn Mal neu.  Heute hat Google **Nano Banana 3** vorgestellt und genau diese Lücke geschlossen.  Das Modell zerlegt ein flaches Bild automatisch in 3-6 transparente PNG-Ebenen über die volle Leinwand",
        "Flache Pixel-Ausgaben waren bisher der Hauptgrund, warum KI-Grafiken im Produktionsalltag oft ausgebremst wurden.  Sobald ein Preis im Online-Shop angepasst oder ein Produkt etwas verschoben werden sollte, veränderten sich bei der Neugenerierung Licht, Schatten und Produktform.  Nano Banana 3 trennt Hintergrund, Grafikelemente, einzelne Objekte und Text sauber voneinander.  Einzelne Ebenen lassen sich gezielt verschieben, austauschen oder ausblenden",
        "Zieht man ein Objekt im Vordergrund zur Seite, füllt das Modell die dahinter verborgenen Hintergrundpixel automatisch auf.  Zusätzlich erzeugt es echte **RGBA-Transparenzkanäle** ohne künstliche Schachbrettmuster.  Für Produktfotos, Icons, Sticker oder Spiel-Assets entfällt damit das mühsame manuelle Freistellen in externer Software",
        "Für Entwickler und Produktteams ist der API-Export als mehrschichtiges SVG mit direkt editierbarem Text besonders relevant.  Statt Buchstaben fest in Pixel einzubrennen, liefert **Nano Banana 3** getrennte Vektorformen und lebendige Textknoten.  Übersetzungen in weitere Sprachen oder spontane Textkorrekturen gelingen ohne Qualitätsverlust, während Schatten und Beleuchtung erhalten bleiben.  Über exakte HEX-Farbcodes und Schriftartnamen lassen sich Markenrichtlinien direkt vorgeben",
        "Technisch unterstützt das Modell native Ausgaben in 1K und 2K sowie Hochskalierungen auf 4K und 8K.  Lokale Änderungen können über Textbefehle, Skizzen, Bereichsmarkierungen oder harte binäre Masken gesteuert werden, ohne den Rest der Szene anzutasten.  Google integriert das Modell in die Gemini-App, Google AI Studio, Google Pics, Google Flow, Google Antigravity und die Gemini-API und versieht jedes Ergebnis standardmäßig mit SynthID und C2PA-Metadaten",
        "Lange Zeit rechtfertigten klassische Design-Abonnements ihren Preis vor allem über präzise Ebenenverwaltung und schnelle Textkorrekturen.  Sobald das zugrundeliegende Bildmodell Transparenz, Hintergrundrekonstruktion, HEX-Markentreue und editierbare SVG-Ebenen direkt per API beherrscht, wandert ein großer Teil der Routinearbeit in automatisierte Pipelines.  Gestalter konzentrieren sich wieder stärker auf die visuelle Idee statt auf das Freistellen einzelner Kanten"
      ]
    },
    "es": {
      "tag": "IA VISUAL Y ARQUITECTURA",
      "title": "Google Nano Banana 3 divide una imagen en 6 capas transparentes",
      "excerpt": "El nuevo modelo Nano Banana 3 de Google descompone imágenes planas en 3-6 capas PNG con transparencia real y archivos SVG con texto editable en vivo.",
      "date": "9 dic 2026",
      "readTime": "4 min de lectura",
      "metrics": [
        {
          "label": "DESCOMPOSICIÓN EN CAPAS",
          "val": "3-6 PNG Alfa + SVG Vivo"
        },
        {
          "label": "RESOLUCIÓN Y MARCA",
          "val": "1K-2K Nativo · 8K · Códigos HEX"
        }
      ],
      "content": [
        "Cualquier equipo que trabaje con generación de imágenes conoce la misma frustración: el encuadre funciona, solo falta corregir una palabra en una esquina y terminas regenerando la escena completa quince veces.  Hoy Google presentó **Nano Banana 3** y por fin ataca ese problema desde la base.  El modelo puede separar una imagen plana en 3-6 capas PNG transparentes de lienzo completo",
        "Las salidas en un único bloque de píxeles complicaban mucho el uso real en comercio electrónico o diseño de producto.  Si había que mover un artículo unos centímetros o cambiar una etiqueta de precio, la siguiente generación alteraba las sombras y la forma original.  Nano Banana 3 aísla fondo, gráficos, objetos individuales y texto en piezas reutilizables.  Así cada elemento puede moverse o reemplazarse sin rehacer el resto",
        "Al desplazar un objeto del primer plano, el modelo rellena de forma automática los píxeles ocultos del fondo que quedaban detrás.  Además genera canales de **transparencia RGBA** reales desde cero, eliminando la necesidad de recortar fondos manualmente.  Para catálogos, iconos de aplicaciones, pegatinas o recursos de videojuegos, este cambio recorta horas de limpieza",
        "El avance más práctico para equipos técnicos llega por la API con la exportación a SVG por capas y texto editable en vivo.  En lugar de incrustar las letras como píxeles fijos, **Nano Banana 3** entrega nodos de texto vivos junto a formas vectoriales.  Esto permite traducir campañas o actualizar cifras directamente manteniendo intactas las sombras y la iluminación de la escena, además de exigir códigos HEX y tipografías exactas",
        "En calidad y edición localizada, el modelo genera de forma nativa en 1K y 2K con escalado hasta 4K y 8K.  Se pueden aislar zonas concretas mediante texto, bocetos, anotaciones o máscaras estrictas sin tocar el resto del diseño.  Google lo despliega en Gemini, Google AI Studio, Google Pics, Google Flow, Google Antigravity y la API de Gemini, incluyendo marca de agua SynthID y credenciales C2PA",
        "Durante años, el control por capas y la rapidez para ajustar textos sostuvieron buena parte del valor de las herramientas tradicionales de diseño.  Cuando el propio modelo generativo entrega transparencia nativa, reconstrucción de fondo, fidelidad HEX y capas SVG editables por API, la producción repetitiva pasa directo a flujos automatizados.  El criterio visual sigue en manos del equipo, pero la carga manual de recorte cae con fuerza"
      ]
    }
  }
};

export default post;
