import type { BlogPostItem } from "../blogIndex";

const post: BlogPostItem = {
  "slug": "tarayicida-sifir-backend-solver-ve-url-state-bulmaca-mimarisi",
  "tag": "MİMARİ & ALGORİTMA",
  "category": "mimari",
  "title": "Sıfır Backend ile Tarayıcıda 2.000 Solver Bölüm ve 16 Bayt UGC",
  "excerpt": "CatFit için 2.000 bölümü tarayıcıda BigInt bitmask BFS ve iki aşamalı budama ile doğruladık. Kullanıcı yapımı tüm bölümler 7 bayt başlık ve 16 bayt grid ile doğrudan ?c= URL parametresinde taşınıyor.",
  "date": "28 Ara 2026",
  "isoDate": "2026-12-28",
  "readTime": "4 dk okuma",
  "imageUrl": "/blog/tarayicida-sifir-backend-solver-ve-url-state-bulmaca-mimarisi.png",
  "metrics": [
    {
      "label": "UGC VERİ BOYUTU",
      "val": "7B Başlık + 16B Grid (8x8)"
    },
    {
      "label": "SOLVER & DOĞRULAMA",
      "val": "2.000 Bölüm · BigInt BFS"
    }
  ],
  "content": [
    "Tarayıcıda ve Android üzerinde çalışan 2.000 bölümlü bir bulmaca oyunu ile kullanıcı bölüm editörü yapmaya kalktığınızda çoğu ekip aynı faturaya sürükleniyor: kimlik doğrulama, Postgres tabloları, moderasyon kuyruğu ve her ay büyüyen API maliyeti.  **CatFit** içindeki `Room Studio` editörünü ve bölüm doğrulama motorunu kurarken bu katmanın tamamını dışarıda bıraktık.  Çözüm arama, akıllı ipucu ve bölüm paylaşımının tamamını deterministik istemci tarafı TypeScript ile çözdük",
    "`solver.ts` içindeki `compileLevel` fonksiyonu, 8x8 boyutuna kadar olan oyun tahtasını yürünebilir `0..N-1` indekslerine düzleştiriyor ve dört yöndeki kayma ışınlarını `slideTargets[idx][dirIdx]` dizisinde önceden hesaplıyor.  JavaScript'teki 32 bitlik bitwise işlemleri 32 kareden sonra taştığı için `solveCompiled`, dolu kareleri tek bir `BigInt` bitmask (`1n << BigInt(tile)`) içinde tutuyor.  Tekrar eden durumları ise `mask.toString(36):head` anahtarıyla ayıklayarak `solveOptimal` için 60.000, anlık ipucu arayan `solveFromState` için 20.000 durum bütçesi altında çalıştırıyor",
    "Açık 7x7 ve 8x8 tahtalarda ham BFS ağacı saniyeler içinde patlıyor.  Aday durumu kuyruğa atmadan önce `isStatePrunable` iki ucuz filtre çalıştırıyor.  İlki, ziyaret edilmemiş kareler üzerinde bir `BigInt` BFS bağlantı kontrolü yapıp tahtayı kopuk ceplere bölen hamleleri anında eliyor.  İkincisi, Hamiltonian derece-1 çıkmaz kontrolü uyguluyor ve kafa karesine komşu olmayan derecesi 1 ya da daha küçük hücreleri sayıyor.  Herhangi bir karede bitebilen tek bir yolda en fazla 1 zorunlu bitiş noktası bulunabildiği için 2 zorunlu uç veya izole bir derece-0 hücresi görüldüğünde tüm alt ağaç o anda budanıyor",
    "Oyuncu çıkmaza girdikten sonra ipucu istediğinde `getSmartHint` yalnızca mevcut durumu sorgulamakla kalmıyor.  `moveHistory` yığınında `undoMove` ile geriye yürüyüp `solveFromState` tekrar çözüm bulana kadar ilerliyor, ardından oyuncuya kaç adım geri alması gerektiğini (`stepsBack`) ve dönüş yönünü (`nextDirAfterUndo`) tam olarak veriyor.  40 el yapımı bölüm ile toplam 2.000 bölümlü kampanya (`mulberry32` ve FNV-1a `hashString` ile tohumlanıyor) tarafında `evaluatePuzzleDifficulty` gerçek oyuncu bilişini ölçüyor: `decisionCount`, `trapCount`, yanlış dalları `solveFromState(altState, 2200)` ile test eden `delayedTrapCount`, `selfStopCount` ve `openness`.  Bu puanlar ilk 20 bölüm rahat kalacak şekilde 10 bölümlü bir testere eğrisine (`x4`/`x7` zor, `x5`/`x8` nefes, `x0` sandık öncesi `x9` çok zor) oturuyor",
    "Kullanıcı yapımı bölümlerin veritabanına ihtiyaç duymamasının sebebi `codec.ts` içindeki ikili paketleme düzeni.  `encodeLevel` ve `decodeLevel` fonksiyonları 7 baytlık sabit bir başlık (`[version=1, width, height, startX, startY, par, titleLen]`) ile başlıyor.  Grid hücreleri hücre başına 2 bit olarak sıkıştırılıyor, yani her baytta 4 kare taşınıyor ve en büyük 8x8 tahta tam olarak 16 bayta sığıyor.  Ardından en fazla 28 UTF-8 baytlık oda başlığı eklenip padding'i silinmiş URL uyumlu Base64 (`-` ve `_`) dizgesine çevriliyor.  Tüm özel bölüm tek bir `?c=` parametresiyle çevrimdışı PWA uyumlu şekilde dolaşıyor",
    "Deterministik veri paketleme ve graf budamayı istemciye indirdiğinizde soğuk başlangıç, veritabanı satırı ve paylaşım gecikmesi tamamen ortadan kalkıyor.  Kendi tarayıcınızda `Room Studio` editörünü açıp bir `?c=` linki üretmek veya çözücünün nasıl davrandığını canlı görmek isterseniz https://kamfire.itibar.app/catfit/?utm_source=kursat_blog&utm_medium=article&utm_campaign=zero_backend_solver adresinden deneyebilirsiniz.  Büyük bir altyapı katmanı yerine doğru veri yapısı seçtiğinizde hem bakım yükü hem aylık sunucu faturası sıfıra iniyor"
  ],
  "translations": {
    "en": {
      "tag": "ARCHITECTURE & ALGORITHMS",
      "title": "Zero-Backend UGC and BigInt Pruning in a 2,000-Level Solver",
      "excerpt": "We verified 2,000 browser puzzle levels using a BigInt bitmask BFS solver with two-stage Hamiltonian pruning, and packed full custom UGC levels into a 7-byte header plus 16-byte ?c= URL payload.",
      "date": "Dec 28, 2026",
      "readTime": "4 min read",
      "metrics": [
        {
          "label": "UGC PAYLOAD",
          "val": "7B Header + 16B Grid (8x8)"
        },
        {
          "label": "SOLVER & VERIFICATION",
          "val": "2,000 Levels · BigInt BFS"
        }
      ],
      "content": [
        "Shipping a browser and Android puzzle game with 2,000 campaign levels and a user level editor usually pushes teams toward auth, Postgres tables, moderation queues, and recurring API bills.  When we built `Room Studio` inside **CatFit**, we skipped the entire database layer.  Optimal solving, dead-end recovery hints, and level sharing all run inside deterministic client-side TypeScript",
        "Inside `solver.ts`, `compileLevel` flattens boards up to 8x8 into walkable tile indices `0..N-1` and precomputes directional slide rays in `slideTargets[idx][dirIdx]`.  Standard 32-bit JavaScript bitwise operators overflow past 32 tiles, so `solveCompiled` tracks occupied cells in a single `BigInt` bitmask (`1n << BigInt(tile)`).  Visited states deduplicate via compact base-36 keys (`mask.toString(36):head`) under a 60,000-state budget in `solveOptimal` and a 20,000-state runtime cap in `solveFromState`",
        "Unpruned BFS explodes quickly on open 7x7 and 8x8 grids.  Before pushing any candidate state onto the queue, `isStatePrunable` executes two fast checks.  First, a `BigInt` BFS connectivity sweep over unvisited cells immediately rejects moves that split the remaining board into disconnected pockets.  Second, a Hamiltonian degree-1 dead-end check counts unvisited tiles not adjacent to the head that have unvisited degree 1 or lower.  Because a single path ending anywhere can contain at most 1 forced terminal endpoint, detecting 2 forced endpoints or an isolated degree-0 tile prunes the entire subtree immediately",
        "When a player asks for a hint after stepping into an unsolvable dead-end, `getSmartHint` walks backward through `moveHistory` via `undoMove` until `solveFromState` finds the nearest recoverable board state, returning exact `stepsBack` and `nextDirAfterUndo`.  Across 40 handcrafted levels and 2,000 total campaign levels seeded with `mulberry32` and FNV-1a `hashString`, `evaluatePuzzleDifficulty` scores actual player cognition: `decisionCount`, `trapCount`, `delayedTrapCount` (testing wrong branches with `solveFromState(altState, 2200)`), `selfStopCount`, and `openness`.  Those scores feed a 10-level sawtooth schedule where Levels 1-20 stay relaxed, `x4`/`x7` spike hard, `x5`/`x8` act as breathers, and `x9` gates the `x0` milestone chest",
        "Sharing custom levels without a backend hinges on the binary layout inside `codec.ts`.  `encodeLevel` and `decodeLevel` start with a 7-byte header (`[version=1, width, height, startX, startY, par, titleLen]`).  Each grid cell packs into 2 bits, placing 4 tiles inside every byte so even the maximum 8x8 board fits in 16 bytes.  Up to 28 UTF-8 title bytes follow, and the buffer becomes URL-safe Base64 with `-`, `_`, and stripped padding.  Every custom room travels inside a `?c=` query parameter with zero database rows, zero cold starts, and full offline PWA compatibility",
        "Moving deterministic state packing and graph pruning to the client eliminates an entire infrastructure tier while keeping hints, validation, and UGC sharing instantaneous.  If you want to open `Room Studio`, generate a `?c=` link, or inspect how the solver behaves live, the build is running at https://kamfire.itibar.app/catfit/?utm_source=kursat_blog&utm_medium=article&utm_campaign=zero_backend_solver.  When the problem domain fits in a few dozen bytes, careful data layout beats spinning up another cloud service"
      ]
    },
    "de": {
      "tag": "ARCHITEKTUR & ALGORITHMEN",
      "title": "2.000 Solver-Level und 16-Byte-UGC ohne Backend im Browser",
      "excerpt": "Für CatFit haben wir 2.000 Level per BigInt-Bitmask-BFS und zweistufigem Hamiltonian-Pruning verifiziert. Nutzerlevel passen als 7-Byte-Header plus 16-Byte-Grid direkt in den ?c=-URL-Parameter.",
      "date": "28. Dez. 2026",
      "readTime": "4 Min. Lesezeit",
      "metrics": [
        {
          "label": "UGC-NUTZLAST",
          "val": "7B Header + 16B Grid (8x8)"
        },
        {
          "label": "SOLVER & PRÜFUNG",
          "val": "2.000 Level · BigInt BFS"
        }
      ],
      "content": [
        "Wer ein Browser- und Android-Puzzlespiel mit 2.000 Leveln samt Level-Editor baut, landet fast automatisch bei Auth-Diensten, Postgres-Tabellen, Moderationsqueues und laufenden API-Kosten.  Beim Bau von `Room Studio` in **CatFit** haben wir die komplette Datenbank-Schicht weggelassen.  Lösungsprüfung, Rücknahme-Hinweise und Level-Teilung laufen deterministisch im Client-TypeScript",
        "In `solver.ts` komprimiert `compileLevel` Felder bis 8x8 auf begehbare Indizes `0..N-1` und berechnet Gleitstrahlen in `slideTargets[idx][dirIdx]` vor.  Weil 32-Bit-Bitoperationen in JavaScript nach 32 Feldern überlaufen, speichert `solveCompiled` belegte Kacheln in einer einzigen `BigInt`-Bitmaske (`1n << BigInt(tile)`).  Besuchte Zustände werden über kompakte Base-36-Schlüssel (`mask.toString(36):head`) mit 60.000 Zuständen in `solveOptimal` und 20.000 in `solveFromState` begrenzt",
        "Auf offenen 7x7- und 8x8-Feldern wächst ungefiltertes BFS rasant an.  Vor jedem Einfügen prüft `isStatePrunable` deshalb zwei günstige Bedingungen.  Zuerst erkennt eine `BigInt`-BFS-Konnektivitätsprüfung getrennte Inselbereiche und verwirft den Zug sofort.  Danach zählt ein Hamiltonian-Grad-1-Check alle unbesuchten Felder abseits des Kopfes mit höchstens 1 freien Nachbarn.  Da ein einziger Pfad mit beliebigem Ende höchstens 1 erzwungenen Endpunkt besitzen darf, schneidet der Solver den gesamten Teilbaum bei 2 Endpunkten oder einer isolierten Grad-0-Zelle direkt ab",
        "Fragt ein Spieler in einer Sackgasse nach Hilfe, läuft `getSmartHint` über `undoMove` rückwärts durch `moveHistory`, bis `solveFromState` wieder eine lösbare Position findet, und liefert exakte `stepsBack` samt `nextDirAfterUndo`.  Für 40 handgebaute Level und 2.000 Kampagnen-Level auf Basis von `mulberry32` und FNV-1a `hashString` bewertet `evaluatePuzzleDifficulty` echte kognitive Hürden: `decisionCount`, `trapCount`, `delayedTrapCount` (Fehlzüge getestet mit `solveFromState(altState, 2200)`), `selfStopCount` und `openness`.  Daraus entsteht ein 10-Level-Sägezahnmuster mit entspannten Leveln 1-20, harten `x4`/`x7`-Spitzen, `x5`/`x8`-Verschnaufpausen und `x9` vor der `x0`-Truhe",
        "Das Teilen eigener Level ohne Server basiert auf dem Binärformat in `codec.ts`.  `encodeLevel` und `decodeLevel` beginnen mit einem 7-Byte-Header (`[version=1, width, height, startX, startY, par, titleLen]`).  Jede Zelle benötigt genau 2 Bit, wodurch 4 Felder in ein Byte passen und selbst ein 8x8-Brett nur 16 Byte belegt.  Es folgen bis zu 28 UTF-8-Bytes für den Titel, kodiert als URL-sicheres Base64 mit `-`, `_` und ohne Padding.  Der komplette Raum wandert im `?c=`-Parameter mit voller Offline-PWA-Tauglichkeit",
        "Wenn deterministische Datenpackung und Graph-Pruning direkt im Browser stattfinden, verschwinden Kaltstarts, Datenbankzeilen und Hosting-Aufwand ersatzlos.  Die Live-Version von `Room Studio` inklusive `?c=`-Link-Export lässt sich unter https://kamfire.itibar.app/catfit/?utm_source=kursat_blog&utm_medium=article&utm_campaign=zero_backend_solver direkt testen.  Passt die Domäne in wenige Dutzend Byte, schlägt ein sauberes Binärlayout jeden zusätzlichen Cloud-Dienst"
      ]
    },
    "es": {
      "tag": "ARQUITECTURA Y ALGORITMOS",
      "title": "2.000 niveles con solver y UGC de 16 bytes sin backend web",
      "excerpt": "Verificamos 2.000 niveles en el navegador con BFS de máscara BigInt y poda hamiltoniana de dos etapas. Cada nivel creado por el usuario viaja en un parámetro ?c= con cabecera de 7 bytes y grid de 16 bytes.",
      "date": "28 dic 2026",
      "readTime": "4 min de lectura",
      "metrics": [
        {
          "label": "CARGA UGC",
          "val": "7B Cabecera + 16B Grid (8x8)"
        },
        {
          "label": "SOLVER Y PRUEBAS",
          "val": "2.000 Niveles · BigInt BFS"
        }
      ],
      "content": [
        "Lanzar un juego de puzles en navegador y Android con 2.000 niveles y editor propio suele arrastrar al equipo hacia autenticación, tablas en Postgres, colas de moderación y facturas mensuales de API.  Al diseñar `Room Studio` dentro de **CatFit**, omitimos toda la base de datos.  La resolución óptima, las pistas de recuperación y el envío de niveles corren en TypeScript determinista del lado del cliente",
        "Dentro de `solver.ts`, `compileLevel` aplana tableros de hasta 8x8 en índices transitables `0..N-1` y precalcula los rayos de deslizamiento en `slideTargets[idx][dirIdx]`.  Los operadores bit a bit de 32 bits en JavaScript se desbordan pasado el bloque 32, así que `solveCompiled` guarda las casillas ocupadas en una sola máscara `BigInt` (`1n << BigInt(tile)`).  Los estados visitados se deduplican mediante claves en base 36 (`mask.toString(36):head`) bajo un límite de 60.000 estados en `solveOptimal` y 20.000 en `solveFromState`",
        "En tableros abiertos de 7x7 u 8x8, una búsqueda BFS sin poda se dispara en segundos.  Antes de encolar cada candidato, `isStatePrunable` ejecuta dos filtros ligeros.  Primero lanza un barrido BFS con `BigInt` sobre las casillas libres para descartar cualquier movimiento que divida el tablero en islas separadas.  Después aplica una comprobación hamiltoniana de grado 1 que cuenta casillas libres no adyacentes a la cabeza con grado libre menor o igual a 1.  Un camino único con final libre admite como máximo 1 extremo forzado, de modo que encontrar 2 extremos o una celda aislada de grado 0 poda todo el subárbol al instante",
        "Cuando un jugador pide una pista tras caer en un callejón sin salida, `getSmartHint` retrocede por `moveHistory` usando `undoMove` hasta que `solveFromState` recupera una posición válida y devuelve `stepsBack` junto a `nextDirAfterUndo`.  Para 40 niveles artesanales y 2.000 niveles de campaña con semilla `mulberry32` y `hashString` FNV-1a, `evaluatePuzzleDifficulty` mide la fricción real: `decisionCount`, `trapCount`, `delayedTrapCount` (probando ramas erróneas con `solveFromState(altState, 2200)`), `selfStopCount` y `openness`.  Estas métricas alimentan una curva en sierra de 10 niveles con arranque suave del 1 al 20, picos `x4`/`x7`, respiros `x5`/`x8` y muro `x9` antes del cofre `x0`",
        "Compartir niveles sin servidor depende del empaquetado binario de `codec.ts`.  `encodeLevel` y `decodeLevel` arrancan con una cabecera de 7 bytes (`[version=1, width, height, startX, startY, par, titleLen]`).  Cada casilla ocupa 2 bits, colocando 4 bloques por byte para que un tablero máximo de 8x8 quepa en 16 bytes.  Detrás se añaden hasta 28 bytes UTF-8 para el título en Base64 seguro para URL con `-`, `_` y sin relleno.  Toda la sala viaja en el parámetro `?c=` con soporte PWA sin conexión",
        "Trasladar el empaquetado determinista y la poda de grafos al cliente elimina una capa entera de infraestructura y mantiene pistas y compartidos al instante.  Puedes abrir `Room Studio` y probar la generación de enlaces `?c=` en https://kamfire.itibar.app/catfit/?utm_source=kursat_blog&utm_medium=article&utm_campaign=zero_backend_solver.  Cuando todo el dominio cabe en unas pocas decenas de bytes, una buena estructura de datos ahorra más que cualquier servicio en la nube"
      ]
    }
  }
};

export default post;
