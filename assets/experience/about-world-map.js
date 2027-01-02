(() => {
 'use strict';
 const root=document.querySelector('#about.ar-brand-about');
 if(!root||!root.querySelector('.ar-map-hero'))return;
 const hero=root.querySelector('.ar-map-hero'),graphics=hero.querySelector('.ar-map-graphics'),zones=hero.querySelector('.ar-market-zones'),select=hero.querySelector('.ar-market-select'),panel=hero.querySelector('.ar-market-panel');
 const title=panel.querySelector('h2'),description=panel.querySelector('p'),primary=panel.querySelector('.ar-market-primary'),secondary=panel.querySelector('.ar-market-secondary'),label=hero.querySelector('.ar-market-label');
 const packs={
 en:{label:'Explore by market',placeholder:'Select a country or region',initial:'Your next energy project',initialBody:'Choose a market to discuss products, technical requirements and delivery.',contact:'Discuss a project',engineering:'Engineering & quality',china:'Engineering, product selection and supply-chain coordination from China.',market:'Discuss product selection, market requirements and delivery with our sales team.',regions:['China','Asia','Middle East','Africa','Europe','North America','Latin America','Oceania']},
 zh:{label:'选择市场',placeholder:'选择国家或地区',initial:'探索您的能源项目',initialBody:'选择市场，沟通产品、技术需求与交付。',contact:'咨询项目',engineering:'工程与质量',china:'从中国协调工程需求、产品选型及供应链交付。',market:'与销售团队沟通产品选型、当地要求和交付需求。',regions:['中国','亚洲','中东','非洲','欧洲','北美','拉丁美洲','大洋洲']},
 es:{label:'Explorar mercados',placeholder:'Seleccionar país o región',initial:'Su próximo proyecto energético',initialBody:'Seleccione un mercado para consultar productos, requisitos técnicos y entrega.',contact:'Consultar un proyecto',engineering:'Ingeniería y calidad',china:'Ingeniería, selección de productos y coordinación de suministro desde China.',market:'Consulte selección de productos, requisitos del mercado y entrega con nuestro equipo comercial.',regions:['China','Asia','Oriente Medio','África','Europa','Norteamérica','Latinoamérica','Oceanía']},
 ru:{label:'Выберите рынок',placeholder:'Выберите страну или регион',initial:'Ваш следующий энергетический проект',initialBody:'Выберите рынок, чтобы обсудить продукцию, технические требования и поставку.',contact:'Обсудить проект',engineering:'Инженерия и качество',china:'Инженерные требования, подбор продукции и координация поставок из Китая.',market:'Обсудите подбор продукции, требования рынка и поставку с нашим отделом продаж.',regions:['Китай','Азия','Ближний Восток','Африка','Европа','Северная Америка','Латинская Америка','Океания']},
 'pt-BR':{"label":"Explore por mercado","placeholder":"Selecione um país ou região","initial":"Seu próximo projeto de energia","initialBody":"Escolha um mercado para conversar sobre produtos, requisitos técnicos e entrega.","contact":"Converse sobre um projeto","engineering":"Engenharia e qualidade","china":"Coordenação de engenharia, seleção de produtos e cadeia de suprimentos a partir da China.","market":"Converse com nossa equipe comercial sobre seleção de produtos, requisitos do mercado e entrega.","regions":["China","Ásia","Oriente Médio","África","Europa","América do Norte","América Latina","Oceania"]},
 vi:{"label":"Khám phá theo thị trường","placeholder":"Chọn quốc gia hoặc khu vực","initial":"Dự án năng lượng tiếp theo của bạn","initialBody":"Chọn thị trường để trao đổi về sản phẩm, yêu cầu kỹ thuật và giao hàng.","contact":"Trao đổi về dự án","engineering":"Kỹ thuật và chất lượng","china":"Phối hợp kỹ thuật, lựa chọn sản phẩm và chuỗi cung ứng từ Trung Quốc.","market":"Trao đổi với đội ngũ kinh doanh về lựa chọn sản phẩm, yêu cầu thị trường và giao hàng.","regions":["Trung Quốc","Châu Á","Trung Đông","Châu Phi","Châu Âu","Bắc Mỹ","Châu Mỹ Latinh","Châu Đại Dương"]}
 };
 /* Reviewed local market-map interaction copy for every selectable locale. */
 Object.assign(packs,{
  "fr": {
    "label": "Explorer les marchés",
    "placeholder": "Choisir un pays ou une région",
    "initial": "Votre prochain projet énergétique",
    "initialBody": "Choisissez un marché pour discuter de vos produits, exigences techniques et modalités de livraison.",
    "contact": "Parler de votre projet",
    "engineering": "Ingénierie et qualité",
    "china": "Coordination de l’ingénierie, de la sélection des produits et de la chaîne d’approvisionnement depuis la Chine.",
    "market": "Échangez avec notre équipe commerciale sur la sélection des produits, les exigences du marché et la livraison.",
    "regions": [
      "Chine",
      "Asie",
      "Moyen-Orient",
      "Afrique",
      "Europe",
      "Amérique du Nord",
      "Amérique latine",
      "Océanie"
    ]
  },
  "de": {
    "label": "Märkte entdecken",
    "placeholder": "Land oder Region auswählen",
    "initial": "Ihr nächstes Energieprojekt",
    "initialBody": "Wählen Sie einen Markt, um Produkte, technische Anforderungen und die Lieferung zu besprechen.",
    "contact": "Projekt besprechen",
    "engineering": "Engineering und Qualität",
    "china": "Koordination von Engineering, Produktauswahl und Lieferkette aus China.",
    "market": "Besprechen Sie die Produktauswahl, Marktanforderungen und Lieferung mit unserem Vertriebsteam.",
    "regions": [
      "China",
      "Asien",
      "Naher Osten",
      "Afrika",
      "Europa",
      "Nordamerika",
      "Lateinamerika",
      "Ozeanien"
    ]
  },
  "pl": {
    "label": "Poznaj rynki",
    "placeholder": "Wybierz kraj lub region",
    "initial": "Twój kolejny projekt energetyczny",
    "initialBody": "Wybierz rynek, aby omówić produkty, wymagania techniczne i dostawę.",
    "contact": "Omów projekt",
    "engineering": "Inżynieria i jakość",
    "china": "Koordynacja inżynierii, doboru produktów i łańcucha dostaw z Chin.",
    "market": "Omów dobór produktów, wymagania rynku i dostawę z naszym zespołem sprzedaży.",
    "regions": [
      "Chiny",
      "Azja",
      "Bliski Wschód",
      "Afryka",
      "Europa",
      "Ameryka Północna",
      "Ameryka Łacińska",
      "Oceania"
    ]
  },
  "it": {
    "label": "Esplora i mercati",
    "placeholder": "Seleziona un paese o una regione",
    "initial": "Il tuo prossimo progetto energetico",
    "initialBody": "Scegli un mercato per discutere i prodotti, i requisiti tecnici e la consegna.",
    "contact": "Parliamo del tuo progetto",
    "engineering": "Ingegneria e qualità",
    "china": "Coordinamento dell’ingegneria, della selezione dei prodotti e della catena di fornitura dalla Cina.",
    "market": "Discuti la selezione dei prodotti, i requisiti del mercato e la consegna con il nostro team commerciale.",
    "regions": [
      "Cina",
      "Asia",
      "Medio Oriente",
      "Africa",
      "Europa",
      "Nord America",
      "America Latina",
      "Oceania"
    ]
  },
  "nl": {
    "label": "Ontdek onze markten",
    "placeholder": "Selecteer een land of regio",
    "initial": "Uw volgende energieproject",
    "initialBody": "Kies een markt om producten, technische vereisten en levering te bespreken.",
    "contact": "Bespreek uw project",
    "engineering": "Engineering en kwaliteit",
    "china": "Coördinatie van engineering, productselectie en toeleveringsketen vanuit China.",
    "market": "Bespreek productkeuze, marktvereisten en levering met ons verkoopteam.",
    "regions": [
      "China",
      "Azië",
      "Midden-Oosten",
      "Afrika",
      "Europa",
      "Noord-Amerika",
      "Latijns-Amerika",
      "Oceanië"
    ]
  },
  "tr": {
    "label": "Pazarları keşfedin",
    "placeholder": "Ülke veya bölge seçin",
    "initial": "Bir sonraki enerji projeniz",
    "initialBody": "Ürünleri, teknik gereksinimleri ve teslimatı görüşmek için bir pazar seçin.",
    "contact": "Projenizi görüşelim",
    "engineering": "Mühendislik ve kalite",
    "china": "Çin'den mühendislik, ürün seçimi ve tedarik zinciri koordinasyonu.",
    "market": "Ürün seçimi, pazar gereksinimleri ve teslimatı satış ekibimizle görüşün.",
    "regions": [
      "Çin",
      "Asya",
      "Orta Doğu",
      "Afrika",
      "Avrupa",
      "Kuzey Amerika",
      "Latin Amerika",
      "Okyanusya"
    ]
  },
  "ja": {
    "label": "市場から探す",
    "placeholder": "国または地域を選択",
    "initial": "次のエネルギープロジェクト",
    "initialBody": "製品、技術要件、納品についてご相談いただく市場を選択してください。",
    "contact": "プロジェクトについて相談する",
    "engineering": "エンジニアリングと品質",
    "china": "中国を拠点とする技術対応、製品選定、サプライチェーンの調整。",
    "market": "製品選定、市場要件、納品について営業チームにご相談ください。",
    "regions": [
      "中国",
      "アジア",
      "中東",
      "アフリカ",
      "欧州",
      "北米",
      "中南米",
      "オセアニア"
    ]
  },
  "ko": {
    "label": "시장별로 살펴보기",
    "placeholder": "국가 또는 지역 선택",
    "initial": "다음 에너지 프로젝트",
    "initialBody": "제품, 기술 요구사항 및 납품에 대해 논의할 시장을 선택하세요.",
    "contact": "프로젝트 상담",
    "engineering": "엔지니어링 및 품질",
    "china": "중국에서 엔지니어링, 제품 선정 및 공급망을 조율합니다.",
    "market": "제품 선정, 시장 요구사항 및 납품에 대해 영업팀과 상담하세요.",
    "regions": [
      "중국",
      "아시아",
      "중동",
      "아프리카",
      "유럽",
      "북아메리카",
      "라틴아메리카",
      "오세아니아"
    ]
  },
  "zh-Hant": {
    "label": "依市場探索",
    "placeholder": "選擇國家或地區",
    "initial": "您的下一個能源專案",
    "initialBody": "選擇市場，以便討論產品、技術需求與交付。",
    "contact": "洽談專案",
    "engineering": "工程與品質",
    "china": "由中國協調工程、產品選型與供應鏈。",
    "market": "與我們的業務團隊討論產品選型、市場需求與交付。",
    "regions": [
      "中國",
      "亞洲",
      "中東",
      "非洲",
      "歐洲",
      "北美洲",
      "拉丁美洲",
      "大洋洲"
    ]
  },
  "ar": {
    "label": "استكشف حسب السوق",
    "placeholder": "اختر دولة أو منطقة",
    "initial": "مشروع الطاقة القادم الخاص بك",
    "initialBody": "اختر سوقًا لمناقشة المنتجات والمتطلبات الفنية والتوريد.",
    "contact": "ناقش مشروعك",
    "engineering": "الهندسة والجودة",
    "china": "تنسيق الهندسة واختيار المنتجات وسلسلة التوريد من الصين.",
    "market": "ناقش اختيار المنتجات ومتطلبات السوق والتوريد مع فريق المبيعات لدينا.",
    "regions": [
      "الصين",
      "آسيا",
      "الشرق الأوسط",
      "أفريقيا",
      "أوروبا",
      "أمريكا الشمالية",
      "أمريكا اللاتينية",
      "أوقيانوسيا"
    ]
  },
  "fa": {
    "label": "بازارها را بررسی کنید",
    "placeholder": "کشور یا منطقه را انتخاب کنید",
    "initial": "پروژه انرژی بعدی شما",
    "initialBody": "بازار مورد نظر را برای گفت‌وگو درباره محصولات، الزامات فنی و تحویل انتخاب کنید.",
    "contact": "درباره پروژه گفت‌وگو کنید",
    "engineering": "مهندسی و کیفیت",
    "china": "هماهنگی مهندسی، انتخاب محصول و زنجیره تأمین از چین.",
    "market": "درباره انتخاب محصول، الزامات بازار و تحویل با تیم فروش ما گفت‌وگو کنید.",
    "regions": [
      "چین",
      "آسیا",
      "خاورمیانه",
      "آفریقا",
      "اروپا",
      "آمریکای شمالی",
      "آمریکای لاتین",
      "اقیانوسیه"
    ]
  },
  "he": {
    "label": "גלו לפי שוק",
    "placeholder": "בחרו מדינה או אזור",
    "initial": "פרויקט האנרגיה הבא שלכם",
    "initialBody": "בחרו שוק כדי לדון במוצרים, בדרישות טכניות ובאספקה.",
    "contact": "בואו נדבר על הפרויקט",
    "engineering": "הנדסה ואיכות",
    "china": "תיאום הנדסה, בחירת מוצרים ושרשרת האספקה מסין.",
    "market": "דברו עם צוות המכירות שלנו על בחירת מוצרים, דרישות השוק ואספקה.",
    "regions": [
      "סין",
      "אסיה",
      "המזרח התיכון",
      "אפריקה",
      "אירופה",
      "צפון אמריקה",
      "אמריקה הלטינית",
      "אוקיאניה"
    ]
  },
  "af": {
    "label": "Verken volgens mark",
    "placeholder": "Kies ’n land of streek",
    "initial": "Jou volgende energieprojek",
    "initialBody": "Kies ’n mark om produkte, tegniese vereistes en aflewering te bespreek.",
    "contact": "Bespreek ’n projek",
    "engineering": "Ingenieurswese en gehalte",
    "china": "Koördinering van ingenieurswese, produkkeuse en die voorsieningsketting vanuit China.",
    "market": "Bespreek produkkeuse, markvereistes en aflewering met ons verkoopspan.",
    "regions": [
      "China",
      "Asië",
      "Midde-Ooste",
      "Afrika",
      "Europa",
      "Noord-Amerika",
      "Latyns-Amerika",
      "Oseanië"
    ]
  },
  "bn": {
    "label": "বাজার অনুযায়ী দেখুন",
    "placeholder": "দেশ বা অঞ্চল নির্বাচন করুন",
    "initial": "আপনার পরবর্তী জ্বালানি প্রকল্প",
    "initialBody": "পণ্য, কারিগরি প্রয়োজনীয়তা ও সরবরাহ নিয়ে আলোচনার জন্য একটি বাজার বেছে নিন।",
    "contact": "প্রকল্প নিয়ে আলোচনা করুন",
    "engineering": "প্রকৌশল ও গুণমান",
    "china": "চীন থেকে প্রকৌশল, পণ্য নির্বাচন ও সরবরাহব্যবস্থার সমন্বয়।",
    "market": "আমাদের বিক্রয় দলের সঙ্গে পণ্য নির্বাচন, বাজারের প্রয়োজনীয়তা ও সরবরাহ নিয়ে আলোচনা করুন।",
    "regions": [
      "চীন",
      "এশিয়া",
      "মধ্যপ্রাচ্য",
      "আফ্রিকা",
      "ইউরোপ",
      "উত্তর আমেরিকা",
      "লাতিন আমেরিকা",
      "ওশেনিয়া"
    ]
  },
  "fil": {
    "label": "Tuklasin ayon sa merkado",
    "placeholder": "Pumili ng bansa o rehiyon",
    "initial": "Ang susunod mong proyekto sa enerhiya",
    "initialBody": "Pumili ng merkado upang pag-usapan ang mga produkto, teknikal na kinakailangan at delivery.",
    "contact": "Pag-usapan ang proyekto",
    "engineering": "Engineering at kalidad",
    "china": "Koordinasyon ng engineering, pagpili ng produkto at supply chain mula sa China.",
    "market": "Talakayin ang pagpili ng produkto, mga kinakailangan sa merkado at delivery sa aming sales team.",
    "regions": [
      "China",
      "Asya",
      "Gitnang Silangan",
      "Africa",
      "Europa",
      "Hilagang Amerika",
      "Latin America",
      "Oceania"
    ]
  },
  "ha": {
    "label": "Bincika bisa kasuwa",
    "placeholder": "Zaɓi ƙasa ko yanki",
    "initial": "Aikin makamashinka na gaba",
    "initialBody": "Zaɓi kasuwa don tattauna kayayyaki, buƙatun fasaha da isarwa.",
    "contact": "Tattauna aikin",
    "engineering": "Injiniyanci da inganci",
    "china": "Haɗa ayyukan injiniyanci, zaɓin kaya da tsarin samar da kaya daga China.",
    "market": "Tattauna zaɓin kaya, buƙatun kasuwa da isarwa tare da ƙungiyar tallace-tallacenmu.",
    "regions": [
      "China",
      "Asiya",
      "Gabas ta Tsakiya",
      "Afirka",
      "Turai",
      "Arewacin Amurka",
      "Latin Amurka",
      "Oceania"
    ]
  },
  "hi": {
    "label": "बाज़ार के अनुसार देखें",
    "placeholder": "देश या क्षेत्र चुनें",
    "initial": "आपका अगला ऊर्जा प्रोजेक्ट",
    "initialBody": "उत्पाद, तकनीकी आवश्यकताओं और डिलीवरी पर चर्चा करने के लिए बाज़ार चुनें।",
    "contact": "प्रोजेक्ट पर चर्चा करें",
    "engineering": "इंजीनियरिंग और गुणवत्ता",
    "china": "चीन से इंजीनियरिंग, उत्पाद चयन और सप्लाई चेन का समन्वय।",
    "market": "हमारी बिक्री टीम से उत्पाद चयन, बाज़ार की आवश्यकताओं और डिलीवरी पर चर्चा करें।",
    "regions": [
      "चीन",
      "एशिया",
      "मध्य पूर्व",
      "अफ्रीका",
      "यूरोप",
      "उत्तरी अमेरिका",
      "लैटिन अमेरिका",
      "ओशिनिया"
    ]
  },
  "id": {
    "label": "Jelajahi berdasarkan pasar",
    "placeholder": "Pilih negara atau wilayah",
    "initial": "Proyek energi Anda berikutnya",
    "initialBody": "Pilih pasar untuk membahas produk, persyaratan teknis, dan pengiriman.",
    "contact": "Diskusikan proyek Anda",
    "engineering": "Rekayasa dan kualitas",
    "china": "Koordinasi rekayasa, pemilihan produk, dan rantai pasok dari Tiongkok.",
    "market": "Diskusikan pemilihan produk, persyaratan pasar, dan pengiriman bersama tim penjualan kami.",
    "regions": [
      "Tiongkok",
      "Asia",
      "Timur Tengah",
      "Afrika",
      "Eropa",
      "Amerika Utara",
      "Amerika Latin",
      "Oseania"
    ]
  },
  "mi": {
    "label": "Tirohia mā te mākete",
    "placeholder": "Kōwhiria he whenua, he rohe rānei",
    "initial": "Tō kaupapa pūngao e whai ake nei",
    "initialBody": "Kōwhiria he mākete hei kōrero mō ngā hua, ngā whakaritenga hangarau me te tuku.",
    "contact": "Kōrerohia tō kaupapa",
    "engineering": "Pūkaha me te kounga",
    "china": "Te whakarite i ngā mahi pūkaha, te kōwhiringa hua me te mekameka tuku mai i Haina.",
    "market": "Kōrero ki tō mātou rōpū hoko mō te kōwhiringa hua, ngā whakaritenga mākete me te tuku.",
    "regions": [
      "Haina",
      "Āhia",
      "Te Rāwhiti Waenga",
      "Āwherika",
      "Ūropi",
      "Te Tai Tokerau o Amerika",
      "Amerika Latina",
      "Ōteania"
    ]
  },
  "ms": {
    "label": "Terokai mengikut pasaran",
    "placeholder": "Pilih negara atau wilayah",
    "initial": "Projek tenaga anda yang seterusnya",
    "initialBody": "Pilih pasaran untuk membincangkan produk, keperluan teknikal dan penghantaran.",
    "contact": "Bincangkan projek anda",
    "engineering": "Kejuruteraan dan kualiti",
    "china": "Penyelarasan kejuruteraan, pemilihan produk dan rantaian bekalan dari China.",
    "market": "Bincangkan pemilihan produk, keperluan pasaran dan penghantaran bersama pasukan jualan kami.",
    "regions": [
      "China",
      "Asia",
      "Timur Tengah",
      "Afrika",
      "Eropah",
      "Amerika Utara",
      "Amerika Latin",
      "Oceania"
    ]
  },
  "sw": {
    "label": "Chunguza kwa soko",
    "placeholder": "Chagua nchi au eneo",
    "initial": "Mradi wako unaofuata wa nishati",
    "initialBody": "Chagua soko ili kujadili bidhaa, mahitaji ya kiufundi na uwasilishaji wa bidhaa.",
    "contact": "Jadili mradi wako",
    "engineering": "Uhandisi na ubora",
    "china": "Uratibu wa uhandisi, uteuzi wa bidhaa na mnyororo wa ugavi kutoka China.",
    "market": "Jadili uteuzi wa bidhaa, mahitaji ya soko na uwasilishaji na timu yetu ya mauzo.",
    "regions": [
      "China",
      "Asia",
      "Mashariki ya Kati",
      "Afrika",
      "Ulaya",
      "Amerika Kaskazini",
      "Amerika ya Kilatini",
      "Oseania"
    ]
  },
  "th": {
    "label": "สำรวจตามตลาด",
    "placeholder": "เลือกประเทศหรือภูมิภาค",
    "initial": "โครงการพลังงานครั้งถัดไปของคุณ",
    "initialBody": "เลือกตลาดเพื่อพูดคุยเกี่ยวกับผลิตภัณฑ์ ข้อกำหนดทางเทคนิค และการส่งมอบ",
    "contact": "ปรึกษาโครงการของคุณ",
    "engineering": "วิศวกรรมและคุณภาพ",
    "china": "การประสานงานด้านวิศวกรรม การเลือกผลิตภัณฑ์ และห่วงโซ่อุปทานจากประเทศจีน",
    "market": "ปรึกษาการเลือกผลิตภัณฑ์ ข้อกำหนดของตลาด และการส่งมอบกับทีมขายของเรา",
    "regions": [
      "จีน",
      "เอเชีย",
      "ตะวันออกกลาง",
      "แอฟริกา",
      "ยุโรป",
      "อเมริกาเหนือ",
      "ลาตินอเมริกา",
      "โอเชียเนีย"
    ]
  },
  "ur": {
    "label": "مارکیٹ کے لحاظ سے دیکھیں",
    "placeholder": "ملک یا خطہ منتخب کریں",
    "initial": "آپ کا اگلا توانائی منصوبہ",
    "initialBody": "مصنوعات، تکنیکی ضروریات اور ترسیل پر بات کرنے کے لیے مارکیٹ منتخب کریں۔",
    "contact": "اپنے منصوبے پر بات کریں",
    "engineering": "انجینئرنگ اور معیار",
    "china": "چین سے انجینئرنگ، مصنوعات کے انتخاب اور سپلائی چین کی ہم آہنگی۔",
    "market": "مصنوعات کے انتخاب، مارکیٹ کی ضروریات اور ترسیل کے بارے میں ہماری سیلز ٹیم سے بات کریں۔",
    "regions": [
      "چین",
      "ایشیا",
      "مشرقِ وسطیٰ",
      "افریقہ",
      "یورپ",
      "شمالی امریکہ",
      "لاطینی امریکہ",
      "اوشیانا"
    ]
  },
  "zu": {
    "label": "Hlola ngokwemakethe",
    "placeholder": "Khetha izwe noma isifunda",
    "initial": "Iphrojekthi yakho yamandla elandelayo",
    "initialBody": "Khetha imakethe ukuze nixoxe ngemikhiqizo, izidingo zobuchwepheshe nokulethwa.",
    "contact": "Xoxa ngephrojekthi yakho",
    "engineering": "Ubunjiniyela nekhwalithi",
    "china": "Ukuxhumanisa ubunjiniyela, ukukhethwa kwemikhiqizo nochungechunge lokuhlinzekwa kwezimpahla kusuka eChina.",
    "market": "Xoxa nethimba lethu lezokuthengisa ngokukhetha imikhiqizo, izidingo zemakethe nokulethwa.",
    "regions": [
      "I-China",
      "I-Asia",
      "IMpumalanga Ephakathi",
      "I-Afrika",
      "IYurophu",
      "INyakatho Melika",
      "ILatin America",
      "I-Oceania"
    ]
  }
});
 const hotspotLabel=()=>words().engineering;
 const codes=['china','asia','middle','africa','europe','north','latin','oceania'],m49=['CN','142','145','002','150','021','419','009'];
 const language=()=>window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'en';
 const base=()=>language().split('-')[0];
 const words=()=>packs[language()]||packs[base()]||packs.en;
 const canonicalBuild=()=>'/manufacturing'+(['zh','es','ru'].includes(language())?'-'+language():'')+'.html?lang='+encodeURIComponent(language());
 let metadata={},countryNames={},selection='',kind='',loaded=false,loading=false,hovered=null;
 const selectionDraftKey='anthrise-map-locale-selection';let restoreSelection=null;
 try{if(location.hash.toLowerCase()==='#about'){const raw=sessionStorage.getItem(selectionDraftKey);sessionStorage.removeItem(selectionDraftKey);const draft=raw?JSON.parse(raw):null;if(draft&&Date.now()-draft.time>=0&&Date.now()-draft.time<600000&&['country','region'].includes(draft.kind)){restoreSelection=draft;if(draft.kind==='region'&&codes.includes(draft.selection)){selection=draft.selection;kind='region';}}}}catch{}
 addEventListener('anthrise:before-language-change',()=>{if(root.hidden||!selection||!kind)return;try{sessionStorage.setItem(selectionDraftKey,JSON.stringify({selection,kind,time:Date.now()}))}catch{}});
 const regionColors={china:'#d96c63',asia:'#80b5d1',middle:'#d5a566',africa:'#91b67d',europe:'#9da6d9',north:'#8eb0d9',latin:'#81b7a4',oceania:'#cf9ba9'};
 const tooltip=document.createElement('div');tooltip.className='ar-map-tooltip';tooltip.hidden=true;tooltip.setAttribute('aria-hidden','true');hero.append(tooltip);
 const names=()=>{try{return new Intl.DisplayNames([language()],{type:'region',fallback:'none'})}catch{return new Intl.DisplayNames(['en'],{type:'region',fallback:'none'})}};
 const countryName=id=>{const x=metadata[id];if(!x)return id;const fallback=countryNames[language()]?.[x.code]||countryNames[base()]?.[x.code];try{if(/^[A-Z]{2}$/.test(x.code)){const d=names(),resolved=d.resolvedOptions().locale,local=d.of(x.code);if(base()!=='en'&&resolved.split('-')[0]==='en')return fallback||local||x.name;return local||fallback||x.name}}catch{}return fallback||x.name};
 const regionName=id=>{const i=codes.indexOf(id);if(i<0)return id;if(packs[language()]||packs[base()])return words().regions[i];try{return names().of(m49[i])||words().regions[i]}catch{return words().regions[i]}};
 function marketLink(name){
  const u=new URL('/contact.html',location.origin);u.searchParams.set('lang',language());if(name)u.searchParams.set('market',name);u.hash='inquiry';return u.pathname+u.search+u.hash;
 }
 function update(){
  const w=words();label.textContent=w.label;select.setAttribute('aria-label',w.placeholder);
  const name=kind==='country'?countryName(selection):kind==='region'?regionName(selection):'';
  const isChina=(kind==='country'&&selection==='CN')||(kind==='region'&&selection==='china');
  title.textContent=name||w.initial;description.textContent=!name?w.initialBody:isChina?w.china:w.market;
  primary.textContent=isChina?w.engineering+' →':w.contact+' →';primary.href=isChina?canonicalBuild():marketLink(name);
  primary.dataset.scrollEngineering=isChina?'true':'false';
  secondary.hidden=!isChina;secondary.href=marketLink(name);secondary.textContent=w.contact+' →';
  zones.querySelectorAll('button').forEach(b=>{b.textContent=regionName(b.dataset.region);b.setAttribute('aria-pressed',String(kind==='region'?selection===b.dataset.region:kind==='country'?metadata[selection]?.region===b.dataset.region:false));});
  const svg=graphics.querySelector('svg');if(svg){svg.classList.toggle('has-selection',!!selection);for(const path of svg.querySelectorAll('path[data-country]')){const active=kind==='country'?path.dataset.country===selection:kind==='region'?path.dataset.region===selection:false;path.classList.toggle('is-selected',active);path.style.setProperty('--market-color',kind==='region'&&active?regionColors[selection]:(metadata[path.dataset.country]?.accent||regionColors[path.dataset.region]||'#b9b9b9'));}}
  if(select.options.length>1)select.value=kind==='country'?selection:'';
  const marker=graphics.querySelector('.ar-engineering-hotspot');if(marker)marker.setAttribute('aria-label',hotspotLabel());
 }
 function pick(id,type){selection=id;kind=type;update();}
 function openEngineering(){
  pick('CN','country');
  const section=root.querySelector('#about-engineering');
  if(section)section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
  else location.href=canonicalBuild();
 }
 function positionTooltip(e){
  const box=hero.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
  tooltip.style.left=Math.max(8,Math.min(box.width-tooltip.offsetWidth-8,x+15))+'px';
  tooltip.style.top=Math.max(8,Math.min(box.height-tooltip.offsetHeight-8,y+13))+'px';
 }
 function mountEngineeringHotspot(svg){
  const ns='http://www.w3.org/2000/svg',marker=document.createElementNS(ns,'g');
  // Accurate location on the same equirectangular projection as the country's vector outline.
  const x=36+(114.0579+180)/360*1608,y=22+(85-22.5431)/175*768;
  marker.setAttribute('class','ar-engineering-hotspot');marker.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)})`);
  marker.setAttribute('role','button');marker.setAttribute('tabindex','0');marker.setAttribute('aria-label',hotspotLabel());
  for(const [cls,r] of [['ar-hotspot-hit',34],['ar-hotspot-pulse',20],['ar-hotspot-ring',12],['ar-hotspot-core',6]]){
   const circle=document.createElementNS(ns,'circle');circle.setAttribute('class',cls);circle.setAttribute('r',String(r));marker.append(circle);
  }
  function show(e){clearHover();hovered=marker;tooltip.replaceChildren();const name=document.createElement('strong');name.textContent=hotspotLabel();tooltip.append(name);tooltip.style.setProperty('--market-color','#f2bc6a');tooltip.hidden=false;positionTooltip(e);}
  marker.addEventListener('click',e=>{e.stopPropagation();clearHover();openEngineering();});
  marker.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();clearHover();openEngineering();}});
  marker.addEventListener('focus',()=>{const rect=marker.getBoundingClientRect();show({clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2});});
  marker.addEventListener('blur',clearHover);
  marker.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(e);});
  marker.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){if(hovered!==marker)show(e);else positionTooltip(e);}});
  svg.append(marker);
 }
 function fill(){
  const w=words();const first=document.createElement('option');first.value='';first.textContent=w.placeholder;select.replaceChildren(first);
  const entries=Object.keys(metadata).filter(x=>metadata[x].region!=='antarctica').sort((a,b)=>countryName(a).localeCompare(countryName(b),language()));
  for(const id of entries){const o=document.createElement('option');o.value=id;o.textContent=countryName(id);select.append(o);}
  select.disabled=false;update();
 }
 for(const id of codes){const b=document.createElement('button');b.type='button';b.dataset.region=id;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>pick(id,'region'));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')highlightRegion(id,true)});b.addEventListener('pointerleave',clearHover);zones.append(b);}
 select.disabled=true;select.addEventListener('change',()=>{if(select.value)pick(select.value,'country');else pick('','')});
 graphics.addEventListener('click',e=>{const path=e.target.closest('path[data-country]');if(path&&path.dataset.region!=='antarctica')pick(path.dataset.country,'country')});
 function clearHover(){hovered=null;tooltip.hidden=true;graphics.querySelectorAll('.is-hovered').forEach(x=>x.classList.remove('is-hovered'));update();}
 function highlightRegion(region,on){clearHover();if(!on)return;for(const path of graphics.querySelectorAll('path[data-region="'+region+'"]')){path.classList.add('is-hovered');path.style.setProperty('--market-color',regionColors[region]);}}
 function hoverCountry(path,e){
  if(hovered!==path){clearHover();hovered=path;path.classList.add('is-hovered');tooltip.replaceChildren();const name=document.createElement('strong'),region=document.createElement('small');name.textContent=countryName(path.dataset.country);region.textContent=regionName(path.dataset.region);tooltip.append(name);if(region.textContent!==name.textContent)tooltip.append(region);tooltip.style.setProperty('--market-color',metadata[path.dataset.country]?.accent||regionColors[path.dataset.region]);tooltip.hidden=false;}
  positionTooltip(e);
 }
 graphics.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.target.closest('.ar-engineering-hotspot'))return;const path=e.target.closest('path[data-country]');if(path&&path.dataset.region!=='antarctica')hoverCountry(path,e);else if(hovered)clearHover()});
 graphics.addEventListener('pointerleave',clearHover);

 root.addEventListener('click',e=>{const a=e.target.closest('[data-scroll-engineering="true"]');if(!a)return;const section=root.querySelector('#about-engineering');if(section){e.preventDefault();section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});}});
 async function mount(){if(root.hidden||loading||loaded)return;loading=true;try{
  const [map,data,localNames]=await Promise.all([fetch('/assets/experience/anthrise-world-map.svg?v=20270101-mapcolor'),fetch('/assets/experience/world-markets.json?v=20270101-mapcolor'),fetch('/assets/experience/world-market-country-names.json?v=20270102-country1').then(r=>r.ok?r.json():null).catch(()=>null)]);countryNames=localNames?.names||{};if(!map.ok||!data.ok)throw Error('Map unavailable');
  metadata=await data.json();if(restoreSelection?.kind==='country'&&metadata[restoreSelection.selection]&&metadata[restoreSelection.selection].region!=='antarctica'){selection=restoreSelection.selection;kind='country';}restoreSelection=null;const svg=new DOMParser().parseFromString(await map.text(),'image/svg+xml').documentElement;svg.removeAttribute('aria-hidden');svg.setAttribute('role','group');graphics.removeAttribute('aria-hidden');const interactive=document.importNode(svg,true);graphics.replaceChildren(interactive);mountEngineeringHotspot(interactive);loaded=true;fill();
 }catch{graphics.dataset.fallback='true';update();}finally{loading=false;}}
 new MutationObserver(mount).observe(root,{attributes:true,attributeFilter:['hidden']});
 addEventListener('anthrise:language-ready',()=>{if(loaded)fill();else update();});
 update();mount();
})();
