import type { Translations } from './types';

export const translations: Record<'en' | 'id' | 'jp', Translations> = {
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Elang Argawana',
      role: 'Software Engineer',
      tagline: 'Building thoughtful digital experiences through clean interfaces and practical engineering.',
      description:
        'I\'m a software engineer based in Semarang, Indonesia, building and automating web and mobile systems, REST APIs, and backend services — from frontend interfaces to workflow automation.',
      cta_work: 'Selected Work',
      cta_contact: 'Get in touch',
      location: 'Semarang, Central Java, Indonesia',
    },
    specialty: {
      heading: 'What I Do',
      subheading: 'Services and capabilities across the software development lifecycle.',
      services: [
        {
          title: 'Frontend Development',
          description: 'Crafting responsive, accessible, and performant user interfaces using modern frameworks. From pixel-perfect layouts to smooth interactions.',
        },
        {
          title: 'Fullstack Development',
          description: 'End-to-end web application development — from database design and backend APIs to the user-facing interface. Reliable, maintainable systems.',
        },
        {
          title: 'Mobile Development',
          description: 'Cross-platform mobile applications using Flutter and Dart. Building practical apps that work smoothly on Android and iOS.',
        },
        {
          title: 'API Integration',
          description: 'Connecting services through RESTful APIs. Experienced in building and consuming APIs with Laravel, FastAPI, and Node.js.',
        },
      ],
    },
    about: {
      heading: 'About',
      photo_alt: 'Profile photo placeholder — replace with your actual photo',
      paragraphs: [
        'I\'m Elang — an IT and Software Engineer experienced in designing, developing, and automating software systems, web and mobile applications, and backend services. I hold a Diploma in Informatics Engineering from Semarang State Polytechnic.',
        'I specialize in building efficient systems, developing REST APIs, integrating services, managing databases, and automating workflows to streamline business processes.',
        'I also have experience with Python, FastAPI, and Natural Language Processing (NLP), including text analysis, sentiment analysis, and text classification. I\'m proficient in Laravel, PHP, MySQL, PostgreSQL, Vue.js, Next.js, Node.js, Flutter, and FastAPI, with strong problem-solving skills and a structured approach to software engineering.',
        "I'm currently based in Semarang, Central Java, Indonesia.",
      ],
    },
    capabilities: {
      heading: 'Capabilities',
      subheading: 'Technologies and tools I work with across the stack.',
      groups: {
        frontend: 'Frontend',
        backend: 'Backend & API',
        database: 'Database',
        mobile: 'Mobile',
        tools: 'Tools & Workflow',
      },
    },
    work: {
      heading: 'Selected Work',
      subheading: 'A curated selection of projects from freelance and professional engagements.',
      role_label: 'Role',
      tech_label: 'Technologies',
      view_project: 'View Project',
      projects: [
        {
          name: 'Arletta Prime Luxury',
          category: 'Fullstack Development',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Client project at Digivora Creative: main portal and unified operations system for Arletta Prime Luxury, built with Laravel, Inertia.js, Vue.js, and PostgreSQL.',
        },
        {
          name: 'Arletta Gym',
          category: 'Fullstack Development',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Client project at Digivora Creative: gym operations and membership management application for Arletta Prime Luxury, built with Laravel, Inertia.js, Vue.js, and PostgreSQL.',
        },
        {
          name: 'Arletta Kost',
          category: 'Fullstack Development',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Client project at Digivora Creative: boarding-house management for Arletta covering tenant workflows, billing, and room availability with Laravel, Inertia.js, Vue.js, and PostgreSQL.',
        },
        {
          name: 'Arletta Cafe',
          category: 'Fullstack Development',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Client project at Digivora Creative: cafe operations and order management with menus, orders, and reporting using Laravel, Inertia.js, Vue.js, and PostgreSQL.',
        },
        {
          name: 'Aksara Media Promosi',
          category: 'Fullstack Development',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Client project at Digivora Creative: Company website and administrative management dashboard for a digital advertising agency, built with Vue.js, Laravel (Inertia.js), and PostgreSQL.',
        },
        {
          name: 'Desa Wisata Pandansari',
          category: 'Fullstack Development',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Client project at Digivora Creative: Tourism village portal and content management dashboard for Desa Pandansari, built with Vue.js, Laravel (Inertia.js), and PostgreSQL.',
        },
        {
          name: 'Oemah Lestari',
          category: 'Frontend Development',
          role: 'Frontend Developer · PT Violet Global Indonesia',
          description: 'PT Violet Global Indonesia project: Marketplace and housing credit (KPR) platform for residential properties and land in Central Java, developed in collaboration with PT BPR BKK Jateng and Disperakim using Next.js.',
        },
        {
          name: 'Sightway',
          category: 'Mobile & IoT Development',
          role: 'Frontend & IoT Developer',
          description: 'AI-powered emergency monitoring for the visually impaired (Jan–Aug 2025) with IoT sensors, voice recognition and speech-to-text, and instant caregiver notifications via Firebase Cloud Messaging. Built with Arduino, Flutter, Python, and PostgreSQL. Team project with Gilang Raka, associated with Politeknik Negeri Semarang.',
        },
      ],
    },
    experience: {
      heading: 'Experience',
      subheading: 'Professional roles and freelance engagements.',
      items: [
        {
          company: 'PT Total Kilat Solution',
          role: 'Full-Stack Developer',
          location: 'West Jakarta, Indonesia · On-site',
          period: 'Nov 2026 – Present',
          descriptions: [
            'Developing internal logistics and operational systems covering fleet management, trucking operations, fuel management, and sales force automation using Laravel 13, PHP 8.3, Blade, Tailwind CSS, and PostgreSQL.',
            'Enhanced trucking workflows: route pricing, driver trip allowances, trip expenses, and invoicing.',
            'Built fuel management features: RFID mapping, dispenser synchronization, multi-tank stock control, and fuel consumption reporting with GPS mapping.',
            'Implemented fleet maintenance, third-party API integration, work-order workflows, audit trails, and printable operational documents.',
          ],
        },
        {
          company: 'Digivora Creative',
          role: 'Full-Stack Developer (Part-time)',
          location: 'Semarang, Indonesia · Remote',
          period: 'Dec 2025 – Present',
          descriptions: [
            'Developed web-based business applications and digital solutions for F&B, fitness, property, rental, and logistics clients, including Arletta Prime Luxury, across 19+ projects.',
            'Built café and gym POS, cashier apps, QR ordering systems, and management dashboards using Laravel, Inertia.js, and Vue 3; frontends with Vue.js, TypeScript, Vite, Tailwind CSS, and Next.js.',
            'Integrated payment gateways (Xendit and QRIS) with payment validation, pending-payment handling, and transaction workflows.',
            'Built cloud database backups to S3, logistics submission workflows, data filtering, automated PDF reports, and company profile websites integrated with REST APIs.',
          ],
        },
        {
          company: 'PT Violet Global Indonesia',
          role: 'Frontend Developer (Full-Stack Responsibilities) · Contract',
          location: 'Semarang, Indonesia · On-site',
          period: 'Oct 2025 – Mar 2026',
          descriptions: [
            'Developed web application interfaces with Next.js, including the KPR Jateng application in collaboration with BKK.',
            'Built backend services and REST APIs with Python and FastAPI for the Narativa X automation project.',
            'Implemented NLP capabilities: Named Entity Recognition (NER), sentiment analysis, Latent Dirichlet Allocation (LDA), and text classification.',
          ],
        },
        {
          company: 'PT Mikrobisnis Digital Sejahtera (INAmikro)',
          role: 'Backend Developer · Internship',
          location: 'Surakarta, Indonesia · On-site',
          period: 'Sep 2024 – Dec 2024',
          descriptions: [
            'Designed and built backend REST APIs with Laravel and integrated them with a Flutter mobile application.',
            'Developed the INAmikro PPOB admin dashboard to streamline transaction monitoring and management.',
          ],
        },
        {
          company: 'Vrasmedia IT Solution',
          role: 'Frontend Developer · Internship',
          location: 'Semarang, Indonesia · Hybrid',
          period: 'Aug 2024 – Sep 2024',
          descriptions: [
            'Built the E-Raport user interface with Laravel and Bootstrap, integrated with the Kemdikbud education data system.',
          ],
        },
        {
          company: 'Eventy.id',
          role: 'Video Editor · Internship',
          location: 'Semarang, Indonesia · Hybrid',
          period: 'Sep 2020 – Nov 2020',
          descriptions: [
            'Produced promotional showreel videos and event posters for virtual events using Adobe Premiere Pro and After Effects.',
          ],
        },
      ],
    },
    education: {
      heading: 'Education',
      institution: 'Semarang State Polytechnic',
      degree: 'Diploma in Informatics Engineering',
      period: 'Sep 2022 – Sep 2025',
      gpa: 'GPA 3.82 / 4.00',
      support: 'Supplemented by industry certifications in data analytics, network administration, and web development.',
    },
    organization: {
      heading: 'Organization',
      org_name: 'Polytechnic Computer Club (UKM PCC)',
      role: 'Software Department Staff',
      period: 'May 2024 – May 2025',
      contributions: [
        'Presented a session on creating parallax effects in Figma at Goes to Public.',
        'Presented a session on building RESTful APIs using Express.js at PCC Class.',
        'Contributed to the UKM PCC 2024 Administrator Election website.',
        'Contributed to the redesign of the PCC 2024 website.',
        'Contributed to the Techcomfest and PCC 2025 National Seminar websites.',
      ],
    },
    certifications: {
      heading: 'Certifications',
      items: [
        { name: 'Big Data Analyst Associate', year: '2025' },
        { name: 'Magang Bersertifikat Angkatan 7', year: '2024' },
        { name: 'MSIB INAmikro — Edukasi dan Digitalisasi UMKM & Pedagang Pasar Rakyat', year: '2024' },
        { name: 'MTCNA', year: '2025' },
        { name: 'Database Design', year: '2023' },
        { name: 'Database Programming with SQL', year: '2023' },
      ],
    },
    contact: {
      heading: 'Contact',
      description:
        'For project inquiries, collaborations, or general questions, feel free to get in touch.',
      email_label: 'Email',
      phone_label: 'Phone',
      location_label: 'Location',
      cta: 'Send an email',
    },
    footer: {
      tagline: 'Designed and built with intention.',
      rights: '© 2026 Elang Argawana. All rights reserved.',
    },
  },

  id: {
    nav: {
      work: 'Proyek',
      about: 'Tentang',
      experience: 'Pengalaman',
      contact: 'Kontak',
    },
    hero: {
      greeting: 'Elang Argawana',
      role: 'Software Engineer',
      tagline: 'Membangun pengalaman digital yang bermakna melalui antarmuka bersih dan rekayasa yang praktis.',
      description:
        'Saya software engineer yang berbasis di Semarang, Indonesia — membangun dan mengotomatisasi sistem web dan mobile, REST API, dan layanan backend, dari antarmuka frontend hingga otomasi alur kerja.',
      cta_work: 'Lihat Proyek',
      cta_contact: 'Hubungi saya',
      location: 'Semarang, Jawa Tengah, Indonesia',
    },
    specialty: {
      heading: 'Yang Saya Lakukan',
      subheading: 'Layanan dan kemampuan di seluruh siklus pengembangan perangkat lunak.',
      services: [
        {
          title: 'Pengembangan Frontend',
          description: 'Membangun antarmuka pengguna yang responsif, aksesibel, dan berkinerja tinggi menggunakan framework modern. Dari layout piksel sempurna hingga interaksi yang mulus.',
        },
        {
          title: 'Pengembangan Fullstack',
          description: 'Pengembangan aplikasi web end-to-end — dari desain database dan backend API hingga antarmuka pengguna. Sistem yang andal dan mudah dirawat.',
        },
        {
          title: 'Pengembangan Mobile',
          description: 'Aplikasi mobile lintas platform menggunakan Flutter dan Dart. Membangun aplikasi praktis yang berjalan lancar di Android dan iOS.',
        },
        {
          title: 'Integrasi API',
          description: 'Menghubungkan layanan melalui RESTful API. Berpengalaman membangun dan mengonsumsi API dengan Laravel, FastAPI, dan Node.js.',
        },
      ],
    },
    about: {
      heading: 'Tentang Saya',
      photo_alt: 'Placeholder foto profil — ganti dengan foto wajah Anda',
      paragraphs: [
        'Saya Elang — IT dan Software Engineer yang berpengalaman merancang, mengembangkan, dan mengotomatisasi sistem perangkat lunak, aplikasi web dan mobile, serta layanan backend. Saya lulusan D3 Teknik Informatika Politeknik Negeri Semarang.',
        'Saya berfokus membangun sistem yang efisien, mengembangkan REST API, mengintegrasikan layanan, mengelola database, dan mengotomatisasi alur kerja untuk menyederhanakan proses bisnis.',
        'Saya juga berpengalaman dengan Python, FastAPI, dan Natural Language Processing (NLP), termasuk analisis teks, analisis sentimen, dan klasifikasi teks. Mahir dengan Laravel, PHP, MySQL, PostgreSQL, Vue.js, Next.js, Node.js, Flutter, dan FastAPI, dengan kemampuan pemecahan masalah yang kuat dan pendekatan terstruktur dalam rekayasa perangkat lunak.',
        'Saat ini saya berbasis di Semarang, Jawa Tengah, Indonesia.',
      ],
    },
    capabilities: {
      heading: 'Kemampuan',
      subheading: 'Teknologi dan alat yang saya gunakan di berbagai lapisan pengembangan.',
      groups: {
        frontend: 'Frontend',
        backend: 'Backend & API',
        database: 'Database',
        mobile: 'Mobile',
        tools: 'Alat & Workflow',
      },
    },
    work: {
      heading: 'Proyek Pilihan',
      subheading: 'Pilihan proyek dari pekerjaan lepas dan pengalaman profesional.',
      role_label: 'Peran',
      tech_label: 'Teknologi',
      view_project: 'Lihat Proyek',
      projects: [
        {
          name: 'Arletta Prime Luxury',
          category: 'Pengembangan Fullstack',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Proyek klien Digivora Creative: portal utama dan sistem manajemen terpadu Arletta Prime Luxury, dibangun dengan Laravel, Inertia.js, Vue.js, dan PostgreSQL.',
        },
        {
          name: 'Arletta Gym',
          category: 'Pengembangan Fullstack',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Proyek klien Digivora Creative: aplikasi manajemen operasional dan keanggotaan gym untuk Arletta Prime Luxury, dibangun dengan Laravel, Inertia.js, Vue.js, dan PostgreSQL.',
        },
        {
          name: 'Arletta Kost',
          category: 'Pengembangan Fullstack',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Proyek klien Digivora Creative: aplikasi manajemen kost Arletta mencakup pengelolaan penyewa, penagihan, dan ketersediaan kamar dengan Laravel, Inertia.js, Vue.js, dan PostgreSQL.',
        },
        {
          name: 'Arletta Cafe',
          category: 'Pengembangan Fullstack',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Proyek klien Digivora Creative: sistem operasional kafe dengan fitur menu, pesanan, dan pelaporan menggunakan Laravel, Inertia.js, Vue.js, dan PostgreSQL.',
        },
        {
          name: 'Aksara Media Promosi',
          category: 'Pengembangan Fullstack',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Proyek klien Digivora Creative: Website perusahaan dan dashboard manajemen agensi periklanan digital, dibangun dengan Vue.js, Laravel (Inertia.js), dan PostgreSQL.',
        },
        {
          name: 'Desa Wisata Pandansari',
          category: 'Pengembangan Fullstack',
          role: 'Full-Stack Developer · Digivora Creative',
          description: 'Proyek klien Digivora Creative: Portal desa wisata dan dashboard manajemen konten untuk Desa Pandansari, dibangun dengan Vue.js, Laravel (Inertia.js), dan PostgreSQL.',
        },
        {
          name: 'Oemah Lestari',
          category: 'Pengembangan Frontend',
          role: 'Frontend Developer · PT Violet Global Indonesia',
          description: 'Proyek PT Violet Global Indonesia: Platform marketplace dan kredit perumahan (KPR) serta lahan hunian se-Jawa Tengah, dikembangkan bekerja sama dengan PT BPR BKK Jateng dan Disperakim menggunakan Next.js.',
        },
        {
          name: 'Sightway',
          category: 'Pengembangan Mobile & IoT',
          role: 'Frontend & IoT Developer',
          description: 'Solusi monitoring darurat berbasis AI untuk tunanetra (Jan–Agu 2025) dengan sensor IoT, pengenalan suara dan speech-to-text, serta notifikasi instan ke pendamping via Firebase Cloud Messaging. Dibangun dengan Arduino, Flutter, Python, dan PostgreSQL. Proyek tim bersama Gilang Raka, terkait Politeknik Negeri Semarang.',
        },
      ],
    },
    experience: {
      heading: 'Pengalaman',
      subheading: 'Peran profesional dan pekerjaan lepas.',
      items: [
        {
          company: 'PT Total Kilat Solution',
          role: 'Full-Stack Developer',
          location: 'Jakarta Barat, Indonesia · On-site',
          period: 'Nov 2026 – Sekarang',
          descriptions: [
            'Mengembangkan sistem logistik dan operasional internal mencakup manajemen armada, operasional trucking, manajemen BBM, dan otomasi sales force menggunakan Laravel 13, PHP 8.3, Blade, Tailwind CSS, dan PostgreSQL.',
            'Meningkatkan alur kerja trucking: harga rute, uang jalan sopir, biaya perjalanan, dan invoicing.',
            'Membangun fitur manajemen BBM: pemetaan RFID, sinkronisasi dispenser, kontrol stok multi-tangki, dan laporan konsumsi BBM dengan pemetaan GPS.',
            'Mengimplementasikan perawatan armada, integrasi API pihak ketiga, alur work-order, audit trail, dan dokumen operasional yang dapat dicetak.',
          ],
        },
        {
          company: 'Digivora Creative',
          role: 'Full-Stack Developer (Paruh Waktu)',
          location: 'Semarang, Indonesia · Remote',
          period: 'Des 2025 – Sekarang',
          descriptions: [
            'Mengembangkan aplikasi bisnis berbasis web dan solusi digital untuk klien F&B, fitness, properti, rental, dan logistik, termasuk Arletta Prime Luxury, di lebih dari 19 proyek.',
            'Membangun POS kafe dan gym, aplikasi kasir, sistem pemesanan QR, dan dashboard manajemen dengan Laravel, Inertia.js, dan Vue 3; frontend dengan Vue.js, TypeScript, Vite, Tailwind CSS, dan Next.js.',
            'Mengintegrasikan payment gateway (Xendit dan QRIS) dengan validasi pembayaran, penanganan pembayaran tertunda, dan alur transaksi.',
            'Membangun backup database cloud ke S3, alur pengajuan logistik, filter data, laporan PDF otomatis, dan website company profile yang terintegrasi dengan REST API.',
          ],
        },
        {
          company: 'PT Violet Global Indonesia',
          role: 'Frontend Developer (Tanggung Jawab Full-Stack) · Kontrak',
          location: 'Semarang, Indonesia · On-site',
          period: 'Okt 2025 – Mar 2026',
          descriptions: [
            'Mengembangkan antarmuka aplikasi web dengan Next.js, termasuk aplikasi KPR Jateng bekerja sama dengan BKK.',
            'Membangun layanan backend dan REST API dengan Python dan FastAPI untuk proyek otomasi Narativa X.',
            'Mengimplementasikan NLP: Named Entity Recognition (NER), analisis sentimen, Latent Dirichlet Allocation (LDA), dan klasifikasi teks.',
          ],
        },
        {
          company: 'PT Mikrobisnis Digital Sejahtera (INAmikro)',
          role: 'Backend Developer · Magang',
          location: 'Surakarta, Indonesia · On-site',
          period: 'Sep 2024 – Des 2024',
          descriptions: [
            'Merancang dan membangun REST API backend dengan Laravel serta mengintegrasikannya dengan aplikasi mobile Flutter.',
            'Mengembangkan dashboard admin PPOB INAmikro untuk mempermudah pemantauan dan pengelolaan transaksi.',
          ],
        },
        {
          company: 'Vrasmedia IT Solution',
          role: 'Frontend Developer · Magang',
          location: 'Semarang, Indonesia · Hybrid',
          period: 'Agu 2024 – Sep 2024',
          descriptions: [
            'Membangun antarmuka E-Raport dengan Laravel dan Bootstrap yang terintegrasi dengan sistem data pendidikan Kemdikbud.',
          ],
        },
        {
          company: 'Eventy.id',
          role: 'Video Editor · Magang',
          location: 'Semarang, Indonesia · Hybrid',
          period: 'Sep 2020 – Nov 2020',
          descriptions: [
            'Memproduksi video showreel promosi dan poster untuk acara virtual menggunakan Adobe Premiere Pro dan After Effects.',
          ],
        },
      ],
    },
    education: {
      heading: 'Pendidikan',
      institution: 'Politeknik Negeri Semarang',
      degree: 'D3 Teknik Informatika',
      period: 'Sep 2022 – Sep 2025',
      gpa: 'IPK 3,82 / 4,00',
      support: 'Dilengkapi dengan sertifikasi industri di bidang analitik data, administrasi jaringan, dan pengembangan web.',
    },
    organization: {
      heading: 'Organisasi',
      org_name: 'Unit Kegiatan Mahasiswa PCC (UKM PCC)',
      role: 'Staff Divisi Software',
      period: 'Mei 2024 – Mei 2025',
      contributions: [
        'Mempresentasikan sesi tentang pembuatan efek parallax di Figma pada acara Goes to Public.',
        'Mempresentasikan sesi tentang membangun RESTful API menggunakan Express.js di PCC Class.',
        'Berkontribusi pada website Pemilihan Pengurus UKM PCC 2024.',
        'Berkontribusi pada redesain website PCC 2024.',
        'Berkontribusi pada website Techcomfest dan Seminar Nasional PCC 2025.',
      ],
    },
    certifications: {
      heading: 'Sertifikasi',
      items: [
        { name: 'Big Data Analyst Associate', year: '2025' },
        { name: 'Magang Bersertifikat Angkatan 7', year: '2024' },
        { name: 'MSIB INAmikro — Edukasi dan Digitalisasi UMKM & Pedagang Pasar Rakyat', year: '2024' },
        { name: 'MTCNA', year: '2025' },
        { name: 'Database Design', year: '2023' },
        { name: 'Database Programming with SQL', year: '2023' },
      ],
    },
    contact: {
      heading: 'Kontak',
      description:
        'Untuk pertanyaan proyek, kolaborasi, atau hal lainnya, silakan hubungi saya.',
      email_label: 'Email',
      phone_label: 'Telepon',
      location_label: 'Lokasi',
      cta: 'Kirim email',
    },
    footer: {
      tagline: 'Dirancang dan dibangun dengan penuh perhatian.',
      rights: '© 2026 Elang Argawana. Semua hak dilindungi.',
    },
  },

  jp: {
    nav: {
      work: '制作物',
      about: '私について',
      experience: '経歴',
      contact: '連絡先',
    },
    hero: {
      greeting: 'Elang Argawana',
      role: 'Software Engineer',
      tagline: '明快なインターフェースと実践的なエンジニアリングで、思慮深いデジタル体験を構築します。',
      description:
        'インドネシア・スマランを拠点とするソフトウェアエンジニア。ウェブ・モバイルシステム、REST API、バックエンドサービスの構築と、ワークフロー自動化に取り組んでいます。',
      cta_work: '制作実績を見る',
      cta_contact: 'お問い合わせ',
      location: 'インドネシア、中部ジャワ州スマラン',
    },
    specialty: {
      heading: 'できること',
      subheading: 'ソフトウェア開発ライフサイクル全体にわたるサービスと能力。',
      services: [
        {
          title: 'フロントエンド開発',
          description: 'モダンなフレームワークを使用した、レスポンシブ・アクセシブル・高パフォーマンスなUIの構築。レイアウトの精度からスムーズなインタラクションまで対応します。',
        },
        {
          title: 'フルスタック開発',
          description: 'データベース設計・バックエンドAPIからユーザーインターフェースまで、ウェブアプリケーションのエンドツーエンド開発。信頼性が高く保守しやすいシステムを構築します。',
        },
        {
          title: 'モバイル開発',
          description: 'FlutterとDartを使ったクロスプラットフォームモバイルアプリの開発。AndroidとiOSでスムーズに動作する実用的なアプリを構築します。',
        },
        {
          title: 'API連携',
          description: 'RESTful APIを通じたサービス間連携。Laravel、FastAPI、Node.jsでのAPI構築・利用の豊富な経験があります。',
        },
      ],
    },
    about: {
      heading: '私について',
      photo_alt: 'プロフィール写真プレースホルダー — 実際の写真に置き換えてください',
      paragraphs: [
        'ElangはITおよびソフトウェアエンジニアとして、ソフトウェアシステム、ウェブ・モバイルアプリ、バックエンドサービスの設計・開発・自動化に携わってきました。スマラン国立ポリテクニクで情報工学を修了しています。',
        '効率的なシステムの構築、REST APIの開発、サービス連携、データベース管理、業務プロセスを効率化するワークフロー自動化を得意としています。',
        'Python、FastAPI、自然言語処理（NLP）の経験もあり、テキスト分析、感情分析、テキスト分類に対応します。Laravel、PHP、MySQL、PostgreSQL、Vue.js、Next.js、Node.js、Flutter、FastAPIを使いこなし、高い問題解決力と体系的なアプローチでソフトウェア開発に取り組みます。',
        '現在はインドネシア・中部ジャワ州スマランを拠点としています。',
      ],
    },
    capabilities: {
      heading: 'スキル',
      subheading: '様々な開発領域で活用している技術とツール。',
      groups: {
        frontend: 'フロントエンド',
        backend: 'バックエンド & API',
        database: 'データベース',
        mobile: 'モバイル',
        tools: 'ツール & ワークフロー',
      },
    },
    work: {
      heading: '制作実績',
      subheading: 'フリーランスおよびプロとしての案件から厳選した作品をご紹介します。',
      role_label: '役割',
      tech_label: '技術スタック',
      view_project: 'プロジェクトを見る',
      projects: [
        {
          name: 'Arletta Prime Luxury',
          category: 'フルスタック開発',
          role: 'フルスタック開発者 · Digivora Creative',
          description: 'Digivora Creativeのクライアント案件：Laravel、Inertia.js、Vue.js、PostgreSQLで構築したArletta Prime Luxuryのメインポータルおよび統合管理システム。',
        },
        {
          name: 'Arletta Gym',
          category: 'フルスタック開発',
          role: 'フルスタック開発者 · Digivora Creative',
          description: 'Digivora Creativeのクライアント案件：Laravel、Inertia.js、Vue.js、PostgreSQLで構築したArletta Prime Luxury向けのジム管理・会員管理アプリ。',
        },
        {
          name: 'Arletta Kost',
          category: 'フルスタック開発',
          role: 'フルスタック開発者 · Digivora Creative',
          description: 'Digivora Creativeのクライアント案件：Laravel、Inertia.js、Vue.js、PostgreSQLで構築したArletta向けの下宿・入居者管理アプリ。',
        },
        {
          name: 'Arletta Cafe',
          category: 'フルスタック開発',
          role: 'フルスタック開発者 · Digivora Creative',
          description: 'Digivora Creativeのクライアント案件：Laravel、Inertia.js、Vue.js、PostgreSQLで構築したArletta向けのカフェ運営管理システム。',
        },
        {
          name: 'Aksara Media Promosi',
          category: 'フルスタック開発',
          role: 'フルスタック開発者 · Digivora Creative',
          description: 'Digivora Creativeのクライアント案件：デジタル広告エージェンシーのコーポレートサイトおよび管理ダッシュボード。Vue.js、Laravel（Inertia.js）、PostgreSQLで構築。',
        },
        {
          name: 'Desa Wisata Pandansari',
          category: 'フルスタック開発',
          role: 'フルスタック開発者 · Digivora Creative',
          description: 'Digivora Creativeのクライアント案件：パンダンサリ村のエコツーリズムポータルおよび管理ダッシュボード。Vue.js、Laravel（Inertia.js）、PostgreSQLで構築。',
        },
        {
          name: 'Oemah Lestari',
          category: 'フロントエンド開発',
          role: 'フロントエンド開発者 · PT Violet Global Indonesia',
          description: 'PT Violet Global Indonesiaの案件：PT BPR BKK JatengおよびDisperakimと連携した、中部ジャワ州向けの住宅・土地ローン（KPR）および不動産マーケットプレイス。Next.jsで構築。',
        },
        {
          name: 'Sightway',
          category: 'モバイル・IoT開発',
          role: 'フロントエンド・IoT開発者',
          description: '視覚障がい者向けのAI緊急監視ソリューション（2025年1月〜8月）。IoTセンサー、音声認識・音声テキスト変換、Firebase Cloud Messagingによる介助者への即時通知を実装。Arduino、Flutter、Python、PostgreSQLで構築。Gilang Rakaとのチーム開発、スマラン国立ポリテクニク関連。',
        },
      ],
    },
    experience: {
      heading: '職歴',
      subheading: '専門的な役職とフリーランス案件。',
      items: [
        {
          company: 'PT Total Kilat Solution',
          role: 'フルスタック開発者',
          location: 'インドネシア、西ジャカルタ · オンサイト',
          period: '2026年11月 – 現在',
          descriptions: [
            'Laravel 13、PHP 8.3、Blade、Tailwind CSS、PostgreSQLを用い、車両管理、トラック運行、燃料管理、営業支援自動化を含む社内物流・業務システムを開発。',
            'ルート料金、ドライバー手当、運行経費、請求書発行などトラック運行ワークフローを改善。',
            'RFIDマッピング、ディスペンサー同期、複数タンク在庫管理、GPSマッピング付き燃料消費レポートを開発。',
            '車両メンテナンス、外部API連携、作業指示ワークフロー、監査証跡、印刷可能な業務帳票を実装。',
          ],
        },
        {
          company: 'Digivora Creative',
          role: 'フルスタック開発者（パートタイム）',
          location: 'インドネシア、スマラン · リモート',
          period: '2025年12月 – 現在',
          descriptions: [
            'Arletta Prime Luxuryを含む飲食、フィットネス、不動産、レンタル、物流分野のクライアント向けに、19件以上のウェブ業務アプリとデジタルソリューションを開発。',
            'Laravel、Inertia.js、Vue 3でカフェ・ジムのPOS、レジアプリ、QR注文システム、管理ダッシュボードを構築。フロントエンドはVue.js、TypeScript、Vite、Tailwind CSS、Next.jsを使用。',
            'XenditおよびQRISの決済ゲートウェイを統合し、決済検証、保留決済処理、取引ワークフローを実装。',
            'S3へのクラウドDBバックアップ、物流申請ワークフロー、データフィルタリング、PDFレポート自動生成、REST API連携のコーポレートサイトを開発。',
          ],
        },
        {
          company: 'PT Violet Global Indonesia',
          role: 'フロントエンド開発者（フルスタック兼務）· 契約',
          location: 'インドネシア、スマラン · オンサイト',
          period: '2025年10月 – 2026年3月',
          descriptions: [
            'Next.jsでウェブアプリのUIを開発。BKKとの協働でKPR Jatengアプリケーションにも貢献。',
            'Narativa X自動化プロジェクトのバックエンドサービスとREST APIをPythonとFastAPIで開発。',
            '固有表現認識（NER）、感情分析、潜在的ディリクレ配分法（LDA）、テキスト分類などのNLP機能を実装。',
          ],
        },
        {
          company: 'PT Mikrobisnis Digital Sejahtera (INAmikro)',
          role: 'バックエンド開発者 · インターン',
          location: 'インドネシア、スラカルタ · オンサイト',
          period: '2024年9月 – 2024年12月',
          descriptions: [
            'LaravelでバックエンドREST APIを設計・開発し、Flutterモバイルアプリと連携。',
            'INAmikroのPPOB管理ダッシュボードを開発し、取引の監視・管理を効率化。',
          ],
        },
        {
          company: 'Vrasmedia IT Solution',
          role: 'フロントエンド開発者 · インターン',
          location: 'インドネシア、スマラン · ハイブリッド',
          period: '2024年8月 – 2024年9月',
          descriptions: [
            'LaravelとBootstrapでE-RaportのUIを構築し、Kemdikbud（教育文化省）のシステムと連携。',
          ],
        },
        {
          company: 'Eventy.id',
          role: 'ビデオエディター · インターン',
          location: 'インドネシア、スマラン · ハイブリッド',
          period: '2020年9月 – 2020年11月',
          descriptions: [
            'Adobe Premiere ProとAfter Effectsを用いて、バーチャルイベント向けのプロモーション動画とポスターを制作。',
          ],
        },
      ],
    },
    education: {
      heading: '学歴',
      institution: 'スマラン国立ポリテクニク',
      degree: '情報工学 短期大学士（D3）',
      period: '2022年9月 – 2025年9月',
      gpa: 'GPA 3.82 / 4.00',
      support: 'データ分析、ネットワーク管理、ウェブ開発などの業界認定資格を取得。',
    },
    organization: {
      heading: '課外活動',
      org_name: 'ポリテクニク・コンピュータ・クラブ（UKM PCC）',
      role: 'ソフトウェア部門スタッフ',
      period: '2024年5月 – 2025年5月',
      contributions: [
        'Goes to PublicにてFigmaを使ったパララックス効果の作成について発表。',
        'PCC ClassにてExpress.jsを使ったRESTful API構築について発表。',
        'UKM PCC 2024役員選挙ウェブサイトの開発に貢献。',
        'PCC 2024ウェブサイトのリデザインに貢献。',
        'TechcomfestおよびPCC 2025全国セミナーウェブサイトの開発に貢献。',
      ],
    },
    certifications: {
      heading: '資格・修了証',
      items: [
        { name: 'Big Data Analyst Associate', year: '2025' },
        { name: 'Magang Bersertifikat Angkatan 7', year: '2024' },
        { name: 'MSIB INAmikro — Edukasi dan Digitalisasi UMKM & Pedagang Pasar Rakyat', year: '2024' },
        { name: 'MTCNA', year: '2025' },
        { name: 'Database Design', year: '2023' },
        { name: 'Database Programming with SQL', year: '2023' },
      ],
    },
    contact: {
      heading: '連絡先',
      description:
        'プロジェクトのご相談、協業、その他のお問い合わせはお気軽にご連絡ください。',
      email_label: 'メール',
      phone_label: '電話',
      location_label: '所在地',
      cta: 'メールを送る',
    },
    footer: {
      tagline: '意図を持って設計・構築されました。',
      rights: '© 2026 Elang Argawana. All rights reserved.',
    },
  },
};
