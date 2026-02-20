// Dicionário de traduções
const translations = {
    pt: {
        // HEADER
        nav_home: "Início",
        nav_menu: "Menu",
        nav_about: "Sobre Nós",
        nav_order: "Como Pedir",
        nav_contact: "Contacto",

        // HERO SECTION
        hero_title: "A arte do sushi japonês, com precisão de chef e conforto de delivery.",
        hero_subtitle: "Peixe fresco todos os dias, arroz no ponto certo e cortes precisos. O mesmo rigor de um restaurante japonês, entregue onde você estiver.",
        btn_ubereats: "Pedir pela Uber Eats",
        btn_boltfood: "Pedir pela Bolt Food",

        // MENU HIGHLIGHTS SECTION
        menu_title: "Combinações pensadas para impressionar",
        menu_subtitle: "Dos clássicos aos especiais da casa, escolhemos os favoritos dos nossos clientes para criar experiências completas em cada pedido.",
        menu_item1_title: "Combinado Imperial [24 peças]",
        menu_item1_desc: "Nigiris, sashimis e uramakis de salmão, atum e peixe branco selecionados. Ideal para partilhar e provar o melhor da casa numa só bandeja.",
        menu_item2_title: "Temaki Crocante de Salmão",
        menu_item2_desc: "Alga crocante, salmão fresco, cream cheese e cebolinho. Preparado na hora para manter textura e sabor em cada dentada.",
        menu_item3_title: "Hot Roll Especial da Casa",
        menu_item3_desc: "Uramaki empanado e frito, recheado com salmão e cream cheese, servido com molho quente da casa. Perfeito para quem gosta de algo mais indulgente.",

        // ABOUT SECTION
        about_title: "Mais do que sushi, uma experiência japonesa em casa",
        about_text_p1: "No <strong>[Nome do Seu Restaurante]</strong>, tratamos cada peça de sushi como um detalhe de uma obra maior. Escolhemos peixes frescos, arroz de qualidade superior e trabalhamos com técnicas japonesas tradicionais para garantir corte, textura e sabor no ponto.",
        about_text_p2: "A nossa cozinha é pequena em ego e grande em rigor: temperatura, tempo, sequência de preparação e embalagem são pensados para que o sushi chegue à sua casa tão bem apresentado quanto sairia do balcão de um restaurante.",

        // HOW TO ORDER SECTION
        how_title: "Como fazer o seu pedido",
        how_subtitle: "Em poucos cliques, o Japão chega à sua mesa.",
        how_step1_title: "1. Escolha a plataforma",
        how_step1_desc: "Abra a app ou o site da Uber Eats ou da Bolt Food no seu telemóvel ou computador.",
        how_step2_title: "2. Procure pelo nosso nome",
        how_step2_desc: "Pesquise por \"[Nome do Seu Restaurante]\" e explore o nosso menu completo, com fotos e descrições detalhadas.",
        how_step3_title: "3. Confirme e aguarde",
        how_step3_desc: "Finalize o pedido, acompanhe pela app e receba o seu sushi fresco, embalado com cuidado para manter textura e temperatura.",

        // CONTACT SECTION
        contact_title: "Visite-nos ou faça o seu pedido para entrega",
        contact_address: "[Rua, número] – [Cidade], [Código Postal]\nHorário: [por ex.: Terça a Domingo, 12h–15h • 19h–23h]",
        contact_subtitle: "Fale connosco",
        contact_details: "Telefone / WhatsApp: [teu número]\nEmail: [teu email]\nInstagram: @[teu_instagram]",
        pickup_note: "Também pode levantar o seu pedido no nosso espaço. Faça a encomenda pela Uber Eats ou Bolt Food e escolha a opção de recolha, ou fale connosco diretamente para combinar.",

        // FOOTER
        footer_rights: "&copy; 2026 [Nome do Seu Restaurante]. Todos os direitos reservados.",
        footer_ig: "Instagram",
        footer_fb: "Facebook"
    },
    en: {
        // HEADER
        nav_home: "Home",
        nav_menu: "Menu",
        nav_about: "About Us",
        nav_order: "How to Order",
        nav_contact: "Contact",

        // HERO SECTION
        hero_title: "The Art of Japanese Sushi, Chef's Precision, Delivery Comfort.",
        hero_subtitle: "Fresh fish daily, perfect rice, and precise cuts. The same rigor as a Japanese restaurant, delivered wherever you are.",
        btn_ubereats: "Order on Uber Eats",
        btn_boltfood: "Order on Bolt Food",

        // MENU HIGHLIGHTS SECTION
        menu_title: "Combinations Designed to Impress",
        menu_subtitle: "From classics to house specials, we've selected our customers' favorites to create complete experiences with every order.",
        menu_item1_title: "Imperial Combo [24 pieces]",
        menu_item1_desc: "Chef's selection of salmon, tuna, and white fish nigiris, sashimis, and special uramakis. Ideal for sharing and tasting the best of the house in one tray.",
        menu_item2_title: "Crispy Salmon Temaki",
        menu_item2_desc: "Crispy seaweed, fresh salmon, cream cheese, and chives. Prepared fresh to maintain texture and flavor in every bite.",
        menu_item3_title: "House Special Hot Roll",
        menu_item3_desc: "Breaded and fried uramaki, filled with salmon and cream cheese, served with our secret hot sauce. Perfect for those who enjoy something more indulgent.",

        // ABOUT SECTION
        about_title: "More than sushi, a Japanese experience at home",
        about_text_p1: "At <strong>[Your Restaurant Name]</strong>, we treat each piece of sushi as a detail of a larger work. We select the freshest fish, premium quality rice, and work with traditional Japanese techniques to ensure perfect cut, texture, and flavor.",
        about_text_p2: "Our kitchen is small in ego and big in rigor: temperature, time, preparation sequence, and packaging are all carefully considered so that your sushi arrives at your home as beautifully presented as it would from a restaurant counter.",

        // HOW TO ORDER SECTION
        how_title: "How to Place Your Order",
        how_subtitle: "In just a few clicks, Japan comes to your table.",
        how_step1_title: "1. Choose Your Platform",
        how_step1_desc: "Open the Uber Eats or Bolt Food app or website on your phone or computer.",
        how_step2_title: "2. Find Us",
        how_step2_desc: "Search for <strong>[Your Restaurant Name]</strong> and explore our complete menu, with detailed photos and descriptions.",
        how_step3_title: "3. Confirm and Wait",
        how_step3_desc: "Finalize your order, track it through the app, and receive your fresh, carefully packed sushi to maintain texture and temperature.",

        // CONTACT SECTION
        contact_title: "Visit Us or Order for Delivery",
        contact_address: "[Street, number] – [City], [Postal Code]\nHours: [e.g., Tuesday to Sunday, 12pm–3pm • 7pm–11pm]",
        contact_subtitle: "Contact Us",
        contact_details: "Phone / WhatsApp: [your number]\nEmail: [your email]\nInstagram: @[your_instagram]",
        pickup_note: "You can also pick up your order at our location. Place your order via Uber Eats or Bolt Food and select the pickup option, or contact us directly to arrange.",

        // FOOTER
        footer_rights: "&copy; 2026 [Your Restaurant Name]. All rights reserved.",
        footer_ig: "Instagram",
        footer_fb: "Facebook"
    },
    es: {
        // HEADER
        nav_home: "Inicio",
        nav_menu: "Menú",
        nav_about: "Sobre Nosotros",
        nav_order: "Cómo Pedir",
        nav_contact: "Contacto",

        // HERO SECTION
        hero_title: "El arte del sushi japonés, precisión de chef y comodidad a domicilio.",
        hero_subtitle: "Pescado fresco a diario, arroz en su punto y cortes precisos. El mismo rigor de un restaurante japonés, entregado donde estés.",
        btn_ubereats: "Pedir por Uber Eats",
        btn_boltfood: "Pedir por Bolt Food",

        // MENU HIGHLIGHTS SECTION
        menu_title: "Combinaciones pensadas para impresionar",
        menu_subtitle: "Desde los clásicos hasta los especiales de la casa, hemos seleccionado los favoritos de nuestros clientes para crear experiencias completas en cada pedido.",
        menu_item1_title: "Combinado Imperial [24 piezas]",
        menu_item1_desc: "Selección del chef con nigiris, sashimis y uramakis de salmón, atún y pescado blanco. Ideal para compartir y probar lo mejor de la casa en una sola bandeja.",
        menu_item2_title: "Temaki Crujiente de Salmón",
        menu_item2_desc: "Alga crujiente, salmón fresco, cream cheese y cebollino. Preparado al momento para mantener textura y sabor en cada bocado.",
        menu_item3_title: "Hot Roll Especial de la Casa",
        menu_item3_desc: "Uramaki empanado y frito, relleno de salmón y cream cheese, servido con nuestra salsa caliente secreta. Perfecto para quienes disfrutan de algo más indulgente.",

        // ABOUT SECTION
        about_title: "Más que sushi, una experiencia japonesa en casa",
        about_text_p1: "En <strong>[Nombre de tu Restaurante]</strong>, tratamos cada pieza de sushi como un detalle de una obra mayor. Seleccionamos el pescado más fresco, arroz de calidad superior y trabajamos con técnicas japonesas tradicionales para garantizar el corte, la textura y el sabor perfectos.",
        about_text_p2: "Nuestra cocina es pequeña en ego y grande en rigor: temperatura, tiempo, secuencia de preparación y empaquetado están pensados para que tu sushi llegue a tu casa tan bien presentado como saldría de la barra de un restaurante.",

        // HOW TO ORDER SECTION
        how_title: "Cómo hacer tu pedido",
        how_subtitle: "En pocos clics, Japón llega a tu mesa.",
        how_step1_title: "1. Elige la plataforma",
        how_step1_desc: "Abre la app o el sitio web de Uber Eats o Bolt Food en tu móvil o ordenador.",
        how_step2_title: "2. Búscanos por nuestro nombre",
        how_step2_desc: "Busca \"[Nombre de tu Restaurante]\" y explora nuestro menú completo, con fotos y descripciones detalladas.",
        how_step3_title: "3. Confirma y espera",
        how_step3_desc: "Finaliza el pedido, síguelo a través de la app y recibe tu sushi fresco, cuidadosamente empaquetado para mantener la textura y la temperatura.",

        // CONTACT SECTION
        contact_title: "Visítanos o haz tu pedido a domicilio",
        contact_address: "[Calle, número] – [Ciudad], [Código Postal]\nHorario: [ej.: Martes a Domingo, 12h–15h • 19h–23h]",
        contact_subtitle: "Contáctanos",
        contact_details: "Teléfono / WhatsApp: [tu número]\nEmail: [tu email]\nInstagram: @[tu_instagram]",
        pickup_note: "También puedes recoger tu pedido en nuestro local. Haz el pedido a través de Uber Eats o Bolt Food y selecciona la opción de recogida, o contáctanos directamente para coordinar.",

        // FOOTER
        footer_rights: "&copy; 2026 [Nombre de tu Restaurante]. Todos los derechos reservados.",
        footer_ig: "Instagram",
        footer_fb: "Facebook"
    },
    fr: {
        // HEADER
        nav_home: "Accueil",
        nav_menu: "Menu",
        nav_about: "À Propos",
        nav_order: "Comment Commander",
        nav_contact: "Contact",

        // HERO SECTION
        hero_title: "L'art du sushi japonais, précision de chef et confort de livraison.",
        hero_subtitle: "Poisson frais tous les jours, riz parfait et coupes précises. La même rigueur qu'un restaurant japonais, livré où que vous soyez.",
        btn_ubereats: "Commander sur Uber Eats",
        btn_boltfood: "Commander sur Bolt Food",

        // MENU HIGHLIGHTS SECTION
        menu_title: "Des combinaisons conçues pour impressionner",
        menu_subtitle: "Des classiques aux spécialités de la maison, nous avons sélectionné les favoris de nos clients pour créer des expériences complètes à chaque commande.",
        menu_item1_title: "Assortiment Impérial [24 pièces]",
        menu_item1_desc: "Sélection du chef de nigiris, sashimis et uramakis de saumon, thon et poisson blanc. Idéal pour partager et goûter le meilleur de la maison sur un seul plateau.",
        menu_item2_title: "Temaki Croustillant au Saumon",
        menu_item2_desc: "Algues croustillantes, saumon frais, cream cheese et ciboulette. Préparé à la minute pour conserver texture et saveur à chaque bouchée.",
        menu_item3_title: "Hot Roll Spécial de la Maison",
        menu_item3_desc: "Uramaki pané et frit, garni de saumon et cream cheese, servi avec notre sauce chaude secrète. Parfait pour ceux qui aiment quelque chose de plus gourmand.",

        // ABOUT SECTION
        about_title: "Plus que du sushi, une expérience japonaise à domicile",
        about_text_p1: "Chez <strong>[Nom de votre Restaurant]</strong>, nous treatons chaque pièce de sushi comme le détail d'une œuvre plus grande. Nous sélectionnons les poissons les plus frais, du riz de qualité supérieure et travaillons avec des techniques japonaises traditionnelles pour garantir une coupe, une texture et une saveur parfaites.",
        about_text_p2: "Notre cuisine est petite en ego et grande en rigueur : température, temps, séquence de préparation et emballage sont pensés pour que vos sushis arrivent chez vous aussi bien présentés qu'ils le seraient au comptoir d'un restaurant.",

        // HOW TO ORDER SECTION
        how_title: "Comment passer votre commande",
        how_subtitle: "En quelques clics, le Japon arrive à votre table.",
        how_step1_title: "1. Choisissez la plateforme",
        how_step1_desc: "Ouvrez l'application ou le site web Uber Eats ou Bolt Food sur votre téléphone ou votre ordinateur.",
        how_step2_title: "2. Recherchez notre nom",
        how_step2_desc: "Recherchez \"[Nom de votre Restaurant]\" et explorez notre menu complet, avec des photos et des descriptions détaillées.",
        how_step3_title: "3. Confirmez et attendez",
        how_step3_desc: "Finalisez votre commande, suivez-la via l'application et recevez vos sushis frais, emballés avec soin pour maintenir texture et température.",

        // CONTACT SECTION
        contact_title: "Visitez-nous ou commandez pour la livraison",
        contact_address: "[Rue, numéro] – [Ville], [Code Postal]\nHoraires : [ex. : Mardi au Dimanche, 12h-15h • 19h-23h]",
        contact_subtitle: "Contactez-nous",
        contact_details: "Téléphone / WhatsApp : [votre numéro]\nEmail : [votre email]\nInstagram : @[votre_instagram]",
        pickup_note: "Vous pouvez également récupérer votre commande sur place. Passez commande via Uber Eats ou Bolt Food et sélectionnez l'option de retrait, ou contactez-nous directement pour organiser.",

        // FOOTER
        footer_rights: "&copy; 2026 [Nom de votre Restaurant]. Tous droits réservés.",
        footer_ig: "Instagram",
        footer_fb: "Facebook"
    },
    de: {
        // HEADER
        nav_home: "Startseite",
        nav_menu: "Menü",
        nav_about: "Über Uns",
        nav_order: "Bestellen",
        nav_contact: "Kontakt",

        // HERO SECTION
        hero_title: "Die Kunst des japanischen Sushi, Kochpräzision und Lieferkomfort.",
        hero_subtitle: "Täglich frischer Fisch, perfekter Reis und präzise Schnitte. Die gleiche Sorgfalt wie in einem japanischen Restaurant, geliefert, wo immer Sie sind.",
        btn_ubereats: "Bei Uber Eats bestellen",
        btn_boltfood: "Bei Bolt Food bestellen",

        // MENU HIGHLIGHTS SECTION
        menu_title: "Kombinationen, die beeindrucken",
        menu_subtitle: "Von Klassikern bis zu Hausspezialitäten haben wir die Favoriten unserer Kunden ausgewählt, um mit jeder Bestellung ein umfassendes Erlebnis zu schaffen.",
        menu_item1_title: "Kaiserliches Combo [24 Stücke]",
        menu_item1_desc: "Chef's Auswahl an Nigiris, Sashimis und Uramakis aus Lachs, Thunfisch und Weißfisch. Ideal zum Teilen und um das Beste des Hauses auf einem Tablett zu probieren.",
        menu_item2_title: "Knuspriges Lachs-Temaki",
        menu_item2_desc: "Knusprige Algen, frischer Lachs, Frischkäse und Schnittlauch. Frisch zubereitet, um Textur und Geschmack bei jedem Bissen zu erhalten.",
        menu_item3_title: "Haus-Spezial Hot Roll",
        menu_item3_desc: "Panierter und frittierter Uramaki, gefüllt mit Lachs und Frischkäse, serviert mit unserer geheimen scharfen Sauce. Perfekt für alle, die etwas Besonderes genießen möchten.",

        // ABOUT SECTION
        about_title: "Mehr als Sushi, ein japanisches Erlebnis zu Hause",
        about_text_p1: "Bei <strong>[Name Ihres Restaurants]</strong> behandeln wir jedes Stück Sushi als Detail eines größeren Werkes. Wir wählen den frischesten Fisch, Reis von höchster Qualität und arbeiten mit traditionellen japanischen Techniken, um Schnitt, Textur und Geschmack auf den Punkt zu bringen.",
        about_text_p2: "Unsere Küche ist klein im Ego und groß in der Sorgfalt: Temperatur, Zeit, Zubereitungsreihenfolge und Verpackung sind so konzipiert, dass das Sushi so schön präsentiert bei Ihnen zu Hause ankommt, wie es von der Theke eines Restaurants kommen würde.",

        // HOW TO ORDER SECTION
        how_title: "So geben Sie Ihre Bestellung auf",
        how_subtitle: "Mit nur wenigen Klicks kommt Japan zu Ihnen nach Hause.",
        how_step1_title: "1. Wählen Sie die Plattform",
        how_step1_desc: "Öffnen Sie die Uber Eats oder Bolt Food App oder Website auf Ihrem Telefon oder Computer.",
        how_step2_title: "2. Finden Sie uns",
        how_step2_desc: "Suchen Sie nach <strong>[Name Ihres Restaurants]</strong> und entdecken Sie unser komplettes Menü mit detaillierten Fotos und Beschreibungen.",
        how_step3_title: "3. Bestätigen und warten",
        how_step3_desc: "Schließen Sie Ihre Bestellung ab, verfolgen Sie sie über die App und erhalten Sie Ihr frisches Sushi, sorgfältig verpackt, um Textur und Temperatur zu erhalten.",

        // CONTACT SECTION
        contact_title: "Besuchen Sie uns oder bestellen Sie zur Lieferung",
        contact_address: "[Straße, Nummer] – [Stadt], [Postleitzahl]\nÖffnungszeiten: [z.B. Dienstag bis Sonntag, 12-15 Uhr • 19-23 Uhr]",
        contact_subtitle: "Kontaktieren Sie uns",
        contact_details: "Telefon / WhatsApp: [Ihre Nummer]\nE-Mail: [Ihre E-Mail]\nInstagram: @[Ihr_Instagram]",
        pickup_note: "Sie können Ihre Bestellung auch bei uns abholen. Bestellen Sie über Uber Eats oder Bolt Food und wählen Sie die Abholoption, oder kontaktieren Sie uns direkt, um dies zu arrangieren.",

        // FOOTER
        footer_rights: "&copy; 2026 [Name Ihres Restaurants]. Alle Rechte vorbehalten.",
        footer_ig: "Instagram",
        footer_fb: "Facebook"
    },
    ja: {
        // HEADER
        nav_home: "ホーム",
        nav_menu: "メニュー",
        nav_about: "当店について",
        nav_order: "ご注文方法",
        nav_contact: "お問い合わせ",

        // HERO SECTION
        hero_title: "職人の技が光る本格寿司を、ご自宅へお届け。",
        hero_subtitle: "毎日新鮮な魚、完璧なシャリ、そして正確なカット。レストランの厳しさをそのままに、どこへでもお届けします。",
        btn_ubereats: "Uber Eats で注文",
        btn_boltfood: "Bolt Food で注文",

        // MENU HIGHLIGHTS SECTION
        menu_title: "感動を呼ぶ組み合わせ",
        menu_subtitle: "定番からハウススペシャルまで、お客様のお気に入りを厳選し、一つ一つの注文で完璧な体験を創造します。",
        menu_item1_title: "インペリアルコンボ [24貫]",
        menu_item1_desc: "シェフ厳選のサーモン、マグロ、白身魚の握り、刺身、特製巻き寿司。シェアするのに最適で、当店の最高の味を一度にお楽しみいただけます。",
        menu_item2_title: "クリスピーサーモン手巻き",
        menu_item2_desc: "パリパリの海苔、新鮮なサーモン、クリームチーズ、そしてチャイブ。一口ごとに食感と風味を保つため、作りたてをお届けします。",
        menu_item3_title: "ハウススペシャルホットロール",
        menu_item3_desc: "サーモンとクリームチーズを詰めて揚げた巻き寿司に、秘密のホットソースを添えて。贅沢な一品をお求めの方に最適です。",

        // ABOUT SECTION
        about_title: "寿司を超えた、ご自宅での日本体験",
        about_text_p1: "<strong>[あなたのレストラン名]</strong>では、一つ一つの寿司を大きな作品の一部として扱います。新鮮な魚、最高品質の米を選び、伝統的な日本の技術を用いて、完璧なカット、食感、風味を保証します。",
        about_text_p2: "私たちのキッチンは、エゴは小さく、厳格さは大きいです。温度、時間、調理順序、そして梱包は、レストランのカウンターから提供されるのと同じくらい美しく、寿司がお客様のご自宅に届くように考えられています。",

        // HOW TO ORDER SECTION
        how_title: "ご注文方法",
        how_subtitle: "数クリックで、日本があなたの食卓へ。",
        how_step1_title: "1. プラットフォームを選択",
        how_step1_desc: "スマートフォンまたはコンピューターでUber EatsまたはBolt Foodのアプリまたはウェブサイトを開きます。",
        how_step2_title: "2. 当店を探す",
        how_step2_desc: "<strong>[あなたのレストラン名]</strong>を検索し、詳細な写真と説明付きの全メニューをご覧ください。",
        how_step3_title: "3. 確認して待つ",
        how_step3_desc: "注文を確定し、アプリで追跡し、食感と温度を保つために丁寧に梱包された新鮮な寿司を受け取ります。",

        // CONTACT SECTION
        contact_title: "ご来店またはデリバリーのご注文",
        contact_address: "[番地] – [市], [郵便番号]\n営業時間: [例: 火曜日から日曜日, 12:00–15:00 • 19:00–23:00]",
        contact_subtitle: "お問い合わせ",
        contact_details: "電話 / WhatsApp: [あなたの電話番号]\nEメール: [あなたのEメール]\nInstagram: @[あなたの_instagram]",
        pickup_note: "テイクアウトでのご注文も可能です。Uber Eats または Bolt Food でご注文の際、適切なオプションを選択するか、直接お問い合わせください。",

        // FOOTER
        footer_rights: "&copy; 2026 [あなたのレストラン名]. すべての権利は当店に帰属します。",
        footer_ig: "Instagram",
        footer_fb: "Facebook"
    }
};

function setLanguage(lang) {
    const dict = translations[lang] || translations.pt;
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
            const text = dict[key].replace(/\n/g, "<br>");
            el.innerHTML = text;
        }
    });

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });
}

// Listeners de idioma
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            setLanguage(btn.dataset.lang);
        });
    });

    setLanguage("pt");

    // Inicializa AOS
    AOS.init({
        duration: 900,
        once: true,
        offset: 120
    });
});

// Tema dinâmico
const sectionsWithBg = document.querySelectorAll('.section-with-bg');
const body = document.body;

// Calcula luminosidade média
function isImageLight(imageUrl, callback) {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageUrl;

    img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const sampleSize = 50;
        canvas.width = sampleSize;
        canvas.height = sampleSize;
        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);

        try {
            const imageData = ctx.getImageData(0, 0, sampleSize, sampleSize);
            const data = imageData.data;
            let r = 0, g = 0, b = 0;

            for (let i = 0; i < data.length; i += 4) {
                r += data[i];
                g += data[i + 1];
                b += data[i + 2];
            }

            const pixelCount = data.length / 4;
            const avgR = r / pixelCount;
            const avgG = g / pixelCount;
            const avgB = b / pixelCount;

            const luminance = (0.2126 * avgR + 0.7152 * avgG + 0.0722 * avgB);
            const threshold = 128;
            callback(luminance > threshold);
        } catch (e) {
            console.error("Erro ao analisar a imagem:", e);
            callback(false);
        }
    };

    img.onerror = () => {
        console.error("Erro ao carregar imagem:", imageUrl);
        callback(false);
    };
}

// Aplica tema global
function applyGlobalTheme(isLight) {
    if (isLight) {
        body.classList.remove('theme-dark');
        body.classList.add('theme-light');
    } else {
        body.classList.remove('theme-light');
        body.classList.add('theme-dark');
    }
}

// Tema inicial: sempre dark
document.addEventListener('DOMContentLoaded', () => {
    applyGlobalTheme(false);
});

// Configura imagens de fundo e tema por seção
sectionsWithBg.forEach((section, index) => {
    const imageUrl = section.dataset.bgUrl;
    if (!imageUrl) return;

    const bgImageDiv = document.createElement('div');
    bgImageDiv.classList.add('section-bg-image');
    bgImageDiv.style.backgroundImage = `url(${imageUrl})`;
    section.prepend(bgImageDiv);

    const overlayDiv = document.createElement('div');
    overlayDiv.classList.add('section-overlay');
    section.prepend(overlayDiv);

    // Primeira seção (hero) sempre dark
    if (index === 0) {
        section.dataset.calculatedTheme = 'dark';
    }

    // Demais seções: analisam a imagem
    isImageLight(imageUrl, (isLight) => {
        if (index === 0) {
            // ignora análise para a primeira
            return;
        }
        section.dataset.calculatedTheme = isLight ? 'light' : 'dark';
    });
});

// Observer para mudar tema ao scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentSection = entry.target;
            const calculatedTheme = currentSection.dataset.calculatedTheme;
            if (calculatedTheme) {
                const isLight = (calculatedTheme === 'light');
                applyGlobalTheme(isLight);
            }
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    sectionsWithBg.forEach(section => {
        sectionObserver.observe(section);
    });
});

// Animação do logo
document.addEventListener('DOMContentLoaded', () => {
    const animatedLogo = document.getElementById('animatedLogo');

    if (animatedLogo) {
        animatedLogo.classList.add('animate-drop');

        animatedLogo.addEventListener('animationend', (event) => {
            if (event.animationName === 'logoDropLong') {
                animatedLogo.classList.add('animate-wind');
            }
        }, { once: true });
    }
});
