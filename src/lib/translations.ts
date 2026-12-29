export type Language = 'id' | 'en';

export const translations = {
  id: {
    language: {
      switchToEnglish: 'Beralih ke Bahasa Inggris',
      switchToIndonesian: 'Beralih ke Bahasa Indonesia',
    },
    theme: {
      switchToLight: 'Beralih ke mode terang',
      switchToDark: 'Beralih ke mode gelap',
      light: 'Mode terang',
      dark: 'Mode gelap',
    },
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      projects: 'Proyek',
      experience: 'Pengalaman',
      testimonials: 'Testimoni',
      contact: 'Kontak',
      downloadCV: 'Unduh CV',
    },
    hero: {
      badge: 'IT Business Analyst · Full Stack Developer',
      titleStart: 'Membangun pengalaman web modern dengan',
      titleHighlight: 'kode yang bersih',
      description:
        'Saya merancang dan membangun aplikasi full stack yang skalabel dengan teknologi modern seperti Next.js, TypeScript, dan Supabase. Berfokus pada performa, antarmuka yang bersih, dan produk nyata.',
      getInTouch: 'Hubungi Saya',
      viewProjects: 'Lihat Proyek',
      imageAlt: 'Foto profil Asep Saepudin',
    },
    about: {
      badge: 'Tentang Saya',
      title: 'Saya membangun aplikasi web yang skalabel dan berfokus pada pengguna',
      paragraph1:
        'Lulusan S1 Teknik Informatika dengan pengalaman dalam koordinasi proyek teknologi informasi, analisis kebutuhan bisnis, pengembangan sistem, dan User Acceptance Testing (UAT). Memiliki kemampuan dalam mengelola Change Request (CR) dan Project Request Form (PRF), menjembatani komunikasi antara tim bisnis dan IT, serta memastikan implementasi sistem berjalan sesuai dengan kebutuhan pengguna dan tujuan bisnis.',
      paragraph2:
        'Memiliki pengalaman dalam mengembangkan Web-Based Portal Marketing menggunakan React, Google Apps Script, dan Google Workspace (G Suite), serta menyelenggarakan pelatihan dan mendukung proses adopsi sistem oleh pengguna dan cabang. Memiliki ketertarikan pada bidang Full Stack Development dan Software Engineering, dengan fokus pada pengembangan solusi perangkat lunak yang efektif, efisien, dan mampu memberikan nilai tambah bagi bisnis.',
      imageAlt: 'Tentang Saya',
      cleanCode: 'Kode Bersih',
      fullstackApps: 'Aplikasi Full Stack',
      performance: 'Performa',
    },
    projects: {
      title: 'Beberapa',
      highlight: 'proyek terbaru saya',
      badge: 'Proyek',
      description:
        'Kumpulan proyek yang menunjukkan kemampuan saya dalam merancang, membangun, dan mengembangkan aplikasi full stack modern.',
      all: 'Semua',
      searchPlaceholder: 'Cari nama proyek...',
      searchLabel: 'Cari proyek',
      clearSearch: 'Hapus pencarian',
      filterLabel: 'Filter berdasarkan kategori',
      found: (count: number) => `${count} proyek ditemukan`,
      noProjects: 'Proyek tidak ditemukan',
      noProjectsDescription: 'Coba kata kunci atau kategori lain.',
      resetFilters: 'Atur ulang filter',
      live: 'Demo',
      github: 'GitHub',
      paginationLabel: 'Navigasi halaman proyek',
      previousPage: 'Halaman sebelumnya',
      nextPage: 'Halaman berikutnya',
      page: (page: number) => `Halaman ${page}`,
      items: [
        {
          title: 'Snapkeun Photobooth',
          description:
            'Snapkeun adalah photobooth online untuk mengambil foto berdua, menghiasnya, lalu mengunduh atau membagikannya langsung dari browser. Aplikasi ini sepenuhnya frontend: tanpa database, tanpa login, dan tanpa pembayaran. Foto diproses di perangkat pengguna dan tidak diunggah ke server mana pun.',
          image: '/images/snapkeun.jpeg',
          tags: ['Next.js', 'React', 'TypeScript', 'Google AppScript'],
          liveURL: 'https://snapkeun.vercel.app',
          githubURL: '#',
        },
        {
          title: 'WarBus',
          description:
            'WarBus adalah aplikasi pemesanan tiket bus antarkota yang menghubungkan pelanggan dengan admin dan petugas dalam satu alur. Aplikasi ini dibuat untuk memudahkan pencarian jadwal dan pemilihan kursi sekaligus membantu petugas mengelola pemesanan dan mencatat pembayaran secara manual.',
          image: '/images/warbus.jpeg',
          tags: ['Next.js', 'TypeScript', 'MySQL'],
          liveURL: '#',
          githubURL: 'https://github.com/saepudinasep/tiket_bus',
        },
        {
          title: 'Simulasi Pembiayaan Warung Coding',
          description:
            'Aplikasi PWA untuk mensimulasikan angsuran bulanan lima produk pembiayaan: Mobil, Motor, Motor Baru, Emas, dan Haji. Pengguna dapat membandingkan pilihan tenor dan menyimpan hasilnya sebagai PDF. Seluruh data yang digunakan adalah data dummy, hanya untuk demonstrasi dan bukan patokan pembiayaan.',
          image: '/images/simulasi-pembiayaan.jpeg',
          tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
          liveURL: 'https://simulasi-pembiayaan.vercel.app/',
          githubURL: '',
        },
        {
          title: 'Toko Sports & Outdoor',
          description:
            'Toko Sports & Outdoor adalah aplikasi e-commerce perlengkapan olahraga, sepeda, fitness, dan camping. Aplikasi ini mencakup alur belanja lengkap dari katalog hingga pelacakan pesanan, serta panel untuk admin dan staff dalam mengelola produk, stok, pesanan, dan penjualan.',
          image: '/images/toko-sports-outdoor.jpeg',
          tags: ['Laravel', 'PHP', 'Tailwind CSS', 'MySQL'],
          liveURL: '',
          githubURL: 'https://github.com/saepudinasep/laravel13ecommerce',
        },
        {
          title: 'The Burjo Kang Alik',
          description:
            'The Burjo Kang Alik adalah landing page usaha bubur kacang ijo. Halaman ini menampilkan menu dan harga, keunggulan, testimoni, lokasi, serta kontak, dengan pemesanan langsung lewat WhatsApp.',
          image: '/images/the-burjo.jpeg',
          tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
          liveURL: 'https://theburjo.amplify.app',
          githubURL: '',
        },
        {
          title: 'Loka Rasa Coffe Shop & Cafe',
          description:
            'Loka Rasa adalah landing page coffee shop & cafe di Cirebon. Halaman ini memuat cerita kafe, daftar menu, keunggulan, galeri foto, testimoni, lokasi, dan kontak. Pemesanan serta reservasi diarahkan ke WhatsApp.',
          image: '/images/loka-rasa.jpeg',
          tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
          liveURL: 'http://loka-rasa.amplify.app',
          githubURL: '',
        },
      ],
    },
    experience: {
      title: 'Pengalaman yang',
      highlight: 'berbicara banyak',
      badge: 'Pengalaman',
      description:
        'Perjalanan pengalaman saya dalam koordinasi proyek, analisis kebutuhan, pengembangan sistem, dan implementasi solusi teknologi.',
      role: 'Staf Proyek Marketing',
      company: 'WOM Finance',
      period: '2024 - 2026',
      responsibilities: [
        'Mengkoordinasikan pelaksanaan User Acceptance Testing (UAT), termasuk penyusunan skenario pengujian, pemantauan hasil pengujian, serta tindak lanjut atas temuan masalah dan kebutuhan peningkatan.',
        'Menyusun dan menyelenggarakan pelatihan bagi pengguna dan cabang terkait fitur baru, peningkatan sistem, serta perubahan proses bisnis guna memastikan kelancaran proses adopsi dan implementasi.',
        'Memastikan pelaksanaan implementasi sistem berjalan sesuai dengan ruang lingkup proyek, jadwal yang telah ditetapkan, serta standar kualitas yang berlaku.',
        'Melaksanakan pemantauan dan evaluasi pascaimplementasi untuk mengukur efektivitas solusi yang diterapkan, mengidentifikasi peluang perbaikan, serta mendukung penerapan perbaikan berkelanjutan.',
        'Menjadi penghubung antara tim bisnis, pengguna, dan tim IT dalam proses pengembangan serta implementasi sistem, termasuk koordinasi penyelesaian kendala operasional.',
        'Mengelola proses pengajuan, evaluasi, dan koordinasi Change Request (CR) serta Project Request Form (PRF) guna mendukung pengembangan dan penyempurnaan sistem berdasarkan kebutuhan bisnis.',
        'Berkolaborasi dengan berbagai fungsi bisnis untuk mengidentifikasi kebutuhan, menyusun kebutuhan sistem, serta memastikan kesesuaian antara tujuan bisnis dan solusi teknologi yang dikembangkan.',
        'Mendukung pengelolaan proyek teknologi informasi melalui koordinasi aktivitas proyek, pemantauan progres, identifikasi dan mitigasi risiko, serta penyusunan laporan perkembangan proyek kepada pemangku kepentingan terkait.',
        'Mengembangkan portal marketing berbasis web menggunakan React, Google Apps Script, dan Google Workspace (G Suite) untuk mendukung digitalisasi serta efisiensi proses operasional marketing.',
      ],
      technologies: [
        'Google Apps Script',
        'React',
        'Python',
        'User Acceptance Testing',
        'Manajemen Change Request',
        'Perencanaan Proyek',
      ],
    },
    testimonials: {
      title: 'Apa kata mereka tentang saya',
      badge: 'Testimoni',
      description:
        'Umpan balik dari klien dan rekan kerja yang pernah berkolaborasi dengan saya dalam berbagai proyek.',
      carouselLabel: 'Testimoni',
      previous: 'Testimoni sebelumnya',
      next: 'Testimoni berikutnya',
      goTo: (index: number) => `Buka testimoni ${index}`,
      items: [
        {
          name: 'Dimas Nugroho',
          role: 'IT Project Lead',
          image: '/images/dimas.jpeg',
          feedback:
            'Asep mampu mengoordinasikan kebutuhan bisnis, tim pengguna, dan tim IT dengan sangat baik. Pendekatan yang terstruktur dalam pengelolaan Change Request, UAT, serta implementasi sistem sangat membantu proyek berjalan sesuai jadwal dan tujuan bisnis.',
        },
        {
          name: 'Ayu Larasati',
          role: 'Business Analyst',
          image: '/images/ayu.jpeg',
          feedback:
            'Asep sangat baik dalam menganalisis kebutuhan bisnis dan menyusun requirement yang jelas. Ia mampu menjembatani komunikasi antara pengguna dan tim teknis sehingga solusi yang dikembangkan benar-benar sesuai dengan kebutuhan.',
        },
        {
          name: 'Fajar Santoso',
          role: 'Marketing Project Manager',
          image: '/images/fajar.jpeg',
          feedback:
            'Asep berperan penting dalam pengembangan Web-Based Portal Marketing. Ia tidak hanya membangun solusi dengan React dan Google Apps Script, tetapi juga memastikan proses pelatihan serta adopsi pengguna berjalan lancar.',
        },
        {
          name: 'Annisa Amalia',
          role: 'Credit Marketing Officer',
          image: '/images/nisa.jpeg',
          feedback:
            'Pendampingan Asep selama implementasi dan pascaimplementasi sangat membantu tim kami. Pemantauan, evaluasi, serta tindak lanjut terhadap kendala membuat proses operasional menjadi lebih efisien dan terstruktur.',
        },
      ],
    },
    contact: {
      title: 'Mari membangun',
      highlight: 'sesuatu yang hebat',
      badge: 'Kontak',
      description:
        'Punya proyek dalam pikiran? Saya akan senang mendengar tentangnya. Mari terhubung.',
      formTitle: 'Kirim pesan',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama Anda',
      emailLabel: 'Email',
      emailPlaceholder: 'Email Anda',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Pesan Anda...',
      send: 'Kirim Pesan',
      sending: 'Mengirim Pesan...',
      success: 'Pesan berhasil dikirim',
      error: 'Gagal mengirim pesan',
      informationTitle: 'Informasi Kontak',
      email: 'Email',
      phone: 'Telepon',
      location: 'Lokasi',
      locationValue: 'Indonesia',
    },
    footer: {
      description:
        'Menciptakan pengalaman web modern dan skalabel dengan kode yang bersih serta desain yang matang.',
      rights: 'Hak cipta dilindungi',
    },
  },
  en: {
    language: {
      switchToEnglish: 'Switch to English',
      switchToIndonesian: 'Switch to Indonesian',
    },
    theme: {
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      light: 'Light mode',
      dark: 'Dark mode',
    },
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      testimonials: 'Testimonials',
      contact: 'Contact',
      downloadCV: 'Download CV',
    },
    hero: {
      badge: 'IT Business Analyst · Full Stack Developer',
      titleStart: 'Building modern web experiences with',
      titleHighlight: 'clean code',
      description:
        'I design and build scalable full stack applications using modern technologies such as Next.js, TypeScript, and Supabase. Focused on performance, clean UI, and real-world products.',
      getInTouch: 'Get in touch',
      viewProjects: 'View Projects',
      imageAlt: 'Asep Saepudin profile photo',
    },
    about: {
      badge: 'About Me',
      title: 'I build scalable and user-focused web applications',
      paragraph1:
        'A Bachelor of Informatics Engineering graduate with experience in information technology project coordination, business requirements analysis, system development, and User Acceptance Testing (UAT). Skilled in managing Change Requests (CR) and Project Request Forms (PRF), bridging communication between business and IT teams, and ensuring system implementation aligns with user needs and business objectives.',
      paragraph2:
        'Experienced in developing a Web-Based Marketing Portal using React, Google Apps Script, and Google Workspace (G Suite), as well as conducting training and supporting system adoption by users and branches. Interested in Full Stack Development and Software Engineering, with a focus on developing effective and efficient software solutions that add value to the business.',
      imageAlt: 'About Me',
      cleanCode: 'Clean Code',
      fullstackApps: 'Full Stack Apps',
      performance: 'Performance',
    },
    projects: {
      title: 'Some of my recent',
      highlight: 'work',
      badge: 'Projects',
      description:
        'A selection of projects showcasing my ability to design, build, and scale modern full stack applications.',
      all: 'All',
      searchPlaceholder: 'Search project name...',
      searchLabel: 'Search projects',
      clearSearch: 'Clear search',
      filterLabel: 'Filter by category',
      found: (count: number) => `${count} project${count === 1 ? '' : 's'} found`,
      noProjects: 'No projects found',
      noProjectsDescription: 'Try a different keyword or category.',
      resetFilters: 'Reset filters',
      live: 'Live',
      github: 'GitHub',
      paginationLabel: 'Project pagination',
      previousPage: 'Previous page',
      nextPage: 'Next page',
      page: (page: number) => `Page ${page}`,
      items: [
        {
          title: 'Snapkeun Photobooth',
          description:
            'Snapkeun is an online photobooth for taking photos together, decorating them, and downloading or sharing them directly from the browser. The application is entirely frontend-based: no database, login, or payment is required. Photos are processed on the user device and are never uploaded to a server.',
          image: '/images/snapkeun.jpeg',
          tags: ['Next.js', 'React', 'TypeScript', 'Google AppScript'],
          liveURL: 'https://snapkeun.vercel.app',
          githubURL: '#',
        },
        {
          title: 'WarBus',
          description:
            'WarBus is an intercity bus ticket booking application that connects customers with administrators and officers in one workflow. It simplifies schedule searching and seat selection while helping officers manage bookings and record payments manually.',
          image: '/images/warbus.jpeg',
          tags: ['Next.js', 'TypeScript', 'MySQL'],
          liveURL: '#',
          githubURL: 'https://github.com/saepudinasep/tiket_bus',
        },
        {
          title: 'Warung Coding Financing Simulator',
          description:
            'A PWA that simulates monthly installments for five financing products: Car, Motorcycle, New Motorcycle, Gold, and Hajj. Users can compare tenor options and save the results as a PDF. All data is dummy data for demonstration purposes only and should not be used as a reference for actual financing.',
          image: '/images/simulasi-pembiayaan.jpeg',
          tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
          liveURL: 'https://simulasi-pembiayaan.vercel.app/',
          githubURL: '',
        },
        {
          title: 'The Sports & Outdoor Store',
          description:
            'The Sports & Outdoor Store is an e-commerce application for sports equipment, bicycles, fitness gear, and camping supplies. The application covers the entire shopping process—from browsing the catalog to tracking orders—and includes a panel for administrators and staff to manage products, inventory, orders, and sales.',
          image: '/images/toko-sports-outdoor.jpeg',
          tags: ['Laravel', 'PHP', 'Tailwind CSS', 'MySQL'],
          liveURL: '',
          githubURL: 'https://github.com/saepudinasep/laravel13ecommerce',
        },
        {
          title: 'The Burjo Kang Alik',
          description:
            'The Burjo Kang Alik is a landing page for a mung bean porridge business. The page features a menu with prices, key advantages, customer testimonials, location details, and contact information, with the option to place orders directly via WhatsApp.',
          image: '/images/the-burjo.jpeg',
          tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
          liveURL: 'https://theburjo.amplify.app',
          githubURL: '',
        },
        {
          title: 'Loka Rasa Coffe Shop & Cafe',
          description:
            'Loka Rasa is a landing page for a coffee shop and café in Cirebon. The page features the café’s story, a menu, key highlights, a photo gallery, testimonials, location details, and contact information. Orders and reservations are handled via WhatsApp.',
          image: '/images/loka-rasa.jpeg',
          tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
          liveURL: 'http://loka-rasa.amplify.app',
          githubURL: '',
        },
      ],
    },
    experience: {
      title: 'Experience that',
      highlight: 'speaks volume',
      badge: 'Experience',
      description:
        'A timeline of my experience in project coordination, requirements analysis, system development, and technology solution implementation.',
      role: 'Marketing Project Staff',
      company: 'WOM Finance',
      period: '2024 - 2026',
      responsibilities: [
        'Coordinated User Acceptance Testing (UAT), including test scenario preparation, test result monitoring, and follow-up on defects and enhancement requirements.',
        'Prepared and conducted training for users and branches on new features, system improvements, and business process changes to ensure smooth adoption and implementation.',
        'Ensured system implementation followed the project scope, established schedule, and applicable quality standards.',
        'Performed post-implementation monitoring and evaluation to measure solution effectiveness, identify improvement opportunities, and support continuous improvement.',
        'Acted as a liaison between business teams, users, and the IT team during system development and implementation, including operational issue coordination.',
        'Managed the submission, evaluation, and coordination of Change Requests (CR) and Project Request Forms (PRF) to support system development and enhancement based on business needs.',
        'Collaborated with various business functions to identify requirements, define system requirements, and align business objectives with developed technology solutions.',
        'Supported information technology project management through activity coordination, progress monitoring, risk identification and mitigation, and project status reporting to relevant stakeholders.',
        'Developed a web-based marketing portal using React, Google Apps Script, and Google Workspace (G Suite) to support digitalization and operational efficiency.',
      ],
      technologies: [
        'Google Apps Script',
        'React',
        'Python',
        'User Acceptance Testing',
        'Change Request Management',
        'Project Planning',
      ],
    },
    testimonials: {
      title: 'What people say about me',
      badge: 'Testimonials',
      description:
        'Feedback from clients and collaborators I have worked with on various projects.',
      carouselLabel: 'Testimonials',
      previous: 'Previous testimonial',
      next: 'Next testimonial',
      goTo: (index: number) => `Go to testimonial ${index}`,
      items: [
        {
          name: 'Dimas Nugroho',
          role: 'IT Project Lead',
          image: '/images/dimas.jpeg',
          feedback:
            'Asep coordinates business needs, users, and the IT team exceptionally well. His structured approach to Change Request management, UAT, and system implementation helped the project stay aligned with its schedule and business objectives.',
        },
        {
          name: 'Ayu Larasati',
          role: 'Business Analyst',
          image: '/images/ayu.jpeg',
          feedback:
            'Asep is excellent at analyzing business requirements and documenting clear specifications. He effectively bridges communication between users and the technical team so the solution meets actual needs.',
        },
        {
          name: 'Fajar Santoso',
          role: 'Marketing Project Manager',
          image: '/images/fajar.jpeg',
          feedback:
            'Asep played an important role in developing the Web-Based Marketing Portal. He not only built the solution with React and Google Apps Script, but also ensured training and user adoption ran smoothly.',
        },
        {
          name: 'Annisa Amalia',
          role: 'Credit Marketing Officer',
          image: '/images/nisa.jpeg',
          feedback:
            'Asep’s support during implementation and post-implementation was highly valuable. His monitoring, evaluation, and follow-up on issues made our operational processes more efficient and structured.',
        },
      ],
    },
    contact: {
      title: "Let's build",
      highlight: 'something great',
      badge: 'Contact',
      description: "Have a project in mind? I'd love to hear about it. Let's connect.",
      formTitle: 'Send a message',
      nameLabel: 'Name',
      namePlaceholder: 'Your Name',
      emailLabel: 'Email',
      emailPlaceholder: 'Your Email',
      messageLabel: 'Message',
      messagePlaceholder: 'Your Message...',
      send: 'Send Message',
      sending: 'Sending Message...',
      success: 'Form submitted successfully',
      error: 'Error submitting form',
      informationTitle: 'Contact Information',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      locationValue: 'Indonesia',
    },
    footer: {
      description:
        'Crafting modern, scalable web experiences with clean code and thoughtful design.',
      rights: 'All rights reserved',
    },
  },
} as const;
