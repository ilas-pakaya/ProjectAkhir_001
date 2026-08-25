module.exports = {
  async up(queryInterface) {
    // 1. Insert Data Kategori
    await queryInterface.bulkInsert('categories', [
      { id: 1, name: 'Makanan Utama' },
      { id: 2, name: 'Soto & Sup' },
      { id: 3, name: 'Sate & Bakaran' },
      { id: 4, name: 'Kudapan & Minuman' }
    ]);

    // 2. Insert 50 Data Resep Tradisional Indonesia
    const rawRecipes = [
      {
        category_id: 1,
        name: 'Rendang Daging Sapi',
        origin_region: 'Sumatera Barat',
        cooking_time_minutes: 240,
        servings: 6,
        difficulty: 'Sulit',
        description: 'Daging sapi yang dimasak perlahan dalam santan dan rempah-rempah hingga mengering.',
        ingredients: ['1 kg daging sapi', '1000 ml santan kental', 'Bawang merah, bawang putih, cabai merah', 'Lengkuas, serai, daun jeruk, asam kandis'],
        instructions: ['Haluskan bumbu halus.', 'Rebus santan bersama bumbu dan rempah daun.', 'Masukkan daging, aduk rata.', 'Masak dengan api kecil hingga santan mengering dan cokelat kehitaman.']
      },
      {
        category_id: 2,
        name: 'Soto Ayam Lamongan',
        origin_region: 'Jawa Timur',
        cooking_time_minutes: 60,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Soto ayam berkuah kuning gurih khas Lamongan dengan taburan koya gurih.',
        ingredients: ['500g daging ayam', 'Bumbu soto halus (kunyit, kemiri, bawang)', 'Soehun, tauge, kol', 'Bubuk koya udang'],
        instructions: ['Rebus ayam hingga empuk, suwir dagingnya.', 'Tumis bumbu halus lalu masukkan ke kuah rebusan.', 'Sajikan dengan pelengkap dan taburan koya.']
      },
      {
        category_id: 3,
        name: 'Sate Maranggi',
        origin_region: 'Jawa Barat',
        cooking_time_minutes: 45,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Sate daging sapi bercita rasa manis gurih bermarinasi rempah ketumbar.',
        ingredients: ['500g daging sapi', 'Ketumbar, air asam jawa, gula merah', 'Sambal kecap tomat'],
        instructions: ['Potong daging dadu.', 'Marinasi dengan bumbu halus minimal 30 menit.', 'Tusuk daging lalu bakar hingga matang disajikan dengan sambal kecap.']
      },
      {
        category_id: 1,
        name: 'Nasi Liwet Solo',
        origin_region: 'Jawa Tengah',
        cooking_time_minutes: 50,
        servings: 5,
        difficulty: 'Sedang',
        description: 'Nasi gurih dimasak santan disajikan dengan suwiran ayam, sayur labu siam, dan areh.',
        ingredients: ['Beras, santan, daun salam, serai', 'Ayam suwir', 'Sayur labu siam iris', 'Santan kental (areh)'],
        instructions: ['Masak beras bersama santan dan rempah.', 'Masak opor ayam dan tumis labu siam.', 'Sajikan nasi bersama lauk dan siraman areh.']
      },
      {
        category_id: 2,
        name: 'Coto Makassar',
        origin_region: 'Sulawesi Selatan',
        cooking_time_minutes: 120,
        servings: 5,
        difficulty: 'Sulit',
        description: 'Hidangan sup daging dan jeroan sapi dengan kuah kental kacang tanah sangrai.',
        ingredients: ['500g daging sapi & jeroan', 'Kacang tanah sangrai halus', 'Ketumbar, jintan, sereh, lengkuas', 'Ketupat/Buras'],
        instructions: ['Rebus daging hingga empuk.', 'Tumis bumbu halus dan campurkan kacang tanah sangrai.', 'Tuang bumbu ke kuah rebusan dan sajikan hangat.']
      },
      {
        category_id: 1,
        name: 'Ayam Betutu',
        origin_region: 'Bali',
        cooking_time_minutes: 180,
        servings: 4,
        difficulty: 'Sulit',
        description: 'Ayam utuh yang dibumbui rempah base genep khas Bali lalu dikukus dan dipanggang.',
        ingredients: ['1 ekor ayam utuh', 'Base genep (bawang, cabai, kunyit, kencur, terasi)', 'Daun pisang untuk pembungkus'],
        instructions: ['Lumuri ayam dengan bumbu base genep hingga merata.', 'Bungkus rapat dengan daun pisang.', 'Kukus selama 2 jam lalu panggang sebentar.']
      },
      {
        category_id: 1,
        name: 'Mie Aceh',
        origin_region: 'Aceh',
        cooking_time_minutes: 35,
        servings: 2,
        difficulty: 'Sedang',
        description: 'Mie kuning tebal dengan bumbu rempah kari pedas kaya rempah disajikan dengan daging atau seafood.',
        ingredients: ['Mie kuning basah', 'Daging sapi/udang', 'Bumbu kari halus', 'Acar bawang merah & emping'],
        instructions: ['Tumis bumbu kari hingga harum.', 'Masukkan daging/seafood dan sedikit air.', 'Masukkan mie dan sayuran, masak hingga bumbu meresap.']
      },
      {
        category_id: 1,
        name: 'Gudeg Jogja',
        origin_region: 'DI Yogyakarta',
        cooking_time_minutes: 300,
        servings: 6,
        difficulty: 'Sulit',
        description: 'Nangka muda yang dimasak manis gurih dengan santan dan daun jati.',
        ingredients: ['1 kg nangka muda', 'Santan kental & encer', 'Gula merah, ketumbar, daun jati', 'Telur rebus'],
        instructions: ['Rebus nangka muda dengan gula merah, santan, dan bumbu.', 'Masak dengan api kecil selama beberapa jam hingga cokelat gelap.']
      },
      {
        category_id: 3,
        name: 'Ayam Taliwang',
        origin_region: 'Nusa Tenggara Barat',
        cooking_time_minutes: 45,
        servings: 2,
        difficulty: 'Sedang',
        description: 'Ayam kampung muda bakar dengan bumbu pedas gurih khas Lombok.',
        ingredients: ['1 ekor ayam kampung muda', 'Cabai merah, cabai rawit, terasi Lombok', 'Kencur, bawang merah, jeruk limau'],
        instructions: ['Bakar ayam setengah matang.', 'Lumuri dengan bumbu halus yang sudah ditumis.', 'Bakar kembali hingga matang meresap.']
      },
      {
        category_id: 2,
        name: 'Sup Konro',
        origin_region: 'Sulawesi Selatan',
        cooking_time_minutes: 150,
        servings: 4,
        difficulty: 'Sulit',
        description: 'Sup iga sapi kaya rempah berbahan dasar kluwek yang memberikan warna gelap khas.',
        ingredients: ['1 kg iga sapi', 'Kluwek, kayu manis, cengkeh, ketumbar', 'Bawang merah & putih'],
        instructions: ['Rebus iga sapi hingga empuk.', 'Tumis bumbu halus bersama kluwek dan rempah.', 'Campurkan bumbu ke dalam kuah iga.']
      },
      {
        category_id: 1,
        name: 'Nasi Kuning Manado',
        origin_region: 'Sulawesi Utara',
        cooking_time_minutes: 40,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Nasi kuning khas Manado disajikan dengan pelengkap cakalang fufu suwir pedas.',
        ingredients: ['Beras, kunyit, daun jeruk, santan', 'Ikan cakalang fufu', 'Sambal roa'],
        instructions: ['Aron beras bersama santan dan kunyit, kukus hingga matang.', 'Sajikan dengan cakalang fufu dan sambal roa.']
      },
      {
        category_id: 2,
        name: 'Soto Betawi',
        origin_region: 'DKI Jakarta',
        cooking_time_minutes: 90,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Soto daging sapi dengan kuah kombinasi santan dan susu yang gurih.',
        ingredients: ['500g daging sapi', 'Santan & susu cair', 'Pala, cengkeh, kayu manis', 'Emping & emping'],
        instructions: ['Rebus daging hingga empuk.', 'Tumis bumbu halus dan rempah, tuang santan dan susu.', 'Masukkan daging dan sajikan dengan emping.']
      },
      {
        category_id: 1,
        name: 'Pempek Palembang',
        origin_region: 'Sumatera Selatan',
        cooking_time_minutes: 60,
        servings: 5,
        difficulty: 'Sulit',
        description: 'Olahan daging ikan tenggiri dan sagu yang disajikan dengan kuah cuko asam pedas.',
        ingredients: ['500g daging ikan tenggiri', '350g tepung sagu', 'Gula merah, asam jawa, cabai rawit (kuah cuko)'],
        instructions: ['Uleni ikan dan sagu hingga kalis, bentuk pempek.', 'Rebus hingga mengapung lalu goreng.', 'Sajikan dengan kuah cuko.']
      },
      {
        category_id: 1,
        name: 'Nasi Timbel Sunda',
        origin_region: 'Jawa Barat',
        cooking_time_minutes: 30,
        servings: 3,
        difficulty: 'Mudah',
        description: 'Nasi hangat dibungkus daun pisang disajikan dengan ayam goreng, tahu, tempe, dan lalapan.',
        ingredients: ['Nasi hangat', 'Daun pisang', 'Ayam goreng, tempe, tahu', 'Sambal terasi & lalapan'],
        instructions: ['Bungkus nasi hangat dengan daun pisang.', 'Sajikan bersama lauk pauk dan sambal terasi.']
      },
      {
        category_id: 3,
        name: 'Sate Padang',
        origin_region: 'Sumatera Barat',
        cooking_time_minutes: 60,
        servings: 4,
        difficulty: 'Sulit',
        description: 'Sate lidah atau daging sapi dengan kuah kental berempah kunyit khas Minang.',
        ingredients: ['500g lidah/daging sapi', 'Tepung beras (pengental kuah)', 'Kunyit, sereh, lengkuas, ketumbar'],
        instructions: ['Rebus daging dengan bumbu.', 'Tusuk dan bakar sebentar.', 'Kentalkan sisa air rebusan dengan tepung beras untuk kuah.']
      },
      {
        category_id: 1,
        name: 'Nasi Gandul',
        origin_region: 'Jawa Tengah',
        cooking_time_minutes: 75,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Nasi khas Pati yang disajikan di atas daun pisang dengan siraman kuah santan cokelat gurih.',
        ingredients: ['Daging sapi & jeroan', 'Santan', 'Bawang merah, kecap manis, kluwek sedikit'],
        instructions: ['Rebus daging hingga empuk.', 'Tumis bumbu halus dan kecap, tuang santan.', 'Sajikan nasi disiram kuah hangat.']
      },
      {
        category_id: 2,
        name: 'Rawon Surabaya',
        origin_region: 'Jawa Timur',
        cooking_time_minutes: 120,
        servings: 5,
        difficulty: 'Sulit',
        description: 'Sup daging sapi berkuah hitam pekat alami dari kluwek beraroma khas.',
        ingredients: ['500g daging tetelan sapi', 'Kluwek tua', 'Daun jeruk, sereh, kemiri', 'Tauge pendek & sambal terasi'],
        instructions: ['Tumis bumbu halus dan kluwek hingga matang.', 'Masukkan daging dan air, rebus hingga empuk.', 'Sajikan bersama tauge pendek.']
      },
      {
        category_id: 1,
        name: 'Ayam Woku',
        origin_region: 'Sulawesi Utara',
        cooking_time_minutes: 40,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Olahan ayam berkuah pedas segar beraroma daun kemangi, daun jeruk, dan pandan.',
        ingredients: ['1/2 kg ayam', 'Daun kemangi, daun jeruk, daun pandan, kunyit', 'Cabai rawit melimpah'],
        instructions: ['Tumis bumbu halus dan rempah daun.', 'Masukkan ayam dan sedikit air.', 'Tambahkan daun kemangi sesaat sebelum diangkat.']
      },
      {
        category_id: 1,
        name: 'Babi Guling (Ayam Guling Style)',
        origin_region: 'Bali',
        cooking_time_minutes: 150,
        servings: 6,
        difficulty: 'Sulit',
        description: 'Daging panggang rempah lengkap khas Bali dengan kulit renyah.',
        ingredients: ['Daging pilihan', 'Bumbu basa gede khas Bali', 'Minyak kelapa asli'],
        instructions: ['Lumuri daging dengan bumbu halus.', 'Panggang perlahan sambil diputar hingga kulit renyah.']
      },
      {
        category_id: 2,
        name: 'Soto Banjar',
        origin_region: 'Kalimantan Selatan',
        cooking_time_minutes: 60,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Soto ayam berkuah bening kaya rempah kapulaga, kayu manis, dan cengkeh.',
        ingredients: ['Ayam suwir', 'Kayu manis, kapulaga, cengkeh', 'Ketupat, perkedel kentang, telur rebus'],
        instructions: ['Rebus ayam bersama rempah aromatik.', 'Racik ketupat dan perkedel di mangkuk, siram kuah panas.']
      },
      {
        category_id: 1,
        name: 'Nasi Krawu',
        origin_region: 'Jawa Timur',
        cooking_time_minutes: 60,
        servings: 3,
        difficulty: 'Sedang',
        description: 'Nasi khas Gresik disajikan dengan suwiran daging sapi dan dua jenis serundeng.',
        ingredients: ['Daging sapi', 'Kelapa parut (serundeng merah & kuning)', 'Sambal terasi pedas'],
        instructions: ['Ungkep daging hingga empuk lalu suwir.', 'Sangrai kelapa parut dengan bumbu terpisah.', 'Sajikan nasi bersama serundeng dan daging.']
      },
      {
        category_id: 3,
        name: 'Sate Madura',
        origin_region: 'Jawa Timur',
        cooking_time_minutes: 40,
        servings: 4,
        difficulty: 'Mudah',
        description: 'Sate ayam dengan saus kacang kental gurih manis dan kecap.',
        ingredients: ['500g daging ayam', 'Kacang tanah goreng dihaluskan', 'Gula merah, kecap manis, bawang merah'],
        instructions: ['Tusuk daging ayam dan bakar.', 'Campur kacang halus dengan air hangat dan kecap.', 'Sajikan sate disiram bumbu kacang.']
      },
      {
        category_id: 1,
        name: 'Karedok',
        origin_region: 'Jawa Barat',
        cooking_time_minutes: 15,
        servings: 2,
        difficulty: 'Mudah',
        description: 'Salad sayuran mentah segar yang disiram saus bumbu kacang kencur.',
        ingredients: ['Tauge, terong hijau, kacang panjang, mentimun, kemangi', 'Bumbu kacang kencur'],
        instructions: ['Potong-potong sayuran mentah.', 'Ulek bumbu kacang dan kencur.', 'Campurkan sayuran ke dalam bumbu.']
      },
      {
        category_id: 1,
        name: 'Dendeng Balado',
        origin_region: 'Sumatera Barat',
        cooking_time_minutes: 50,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Irisan daging sapi tipis digoreng renyah disiram sambal balado merah kasar.',
        ingredients: ['500g daging sapi', 'Cabai merah keriting, bawang merah, air jeruk nipis'],
        instructions: ['Rebus daging, iris tipis lalu pipihkan dan goreng renyah.', 'Tumis kasar cabai merah dan bawang, tuang di atas daging.']
      },
      {
        category_id: 2,
        name: 'Soto Mie Bogor',
        origin_region: 'Jawa Barat',
        cooking_time_minutes: 60,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Soto berisi mie kuning, risoles, daging sapi, dan kikil dalam kuah kaldu merah gurih.',
        ingredients: ['Mie kuning, risoles goreng', 'Daging sapi & kikil', 'Tomat, kol, emping, kuah kaldu'],
        instructions: ['Rebus daging untuk buat kaldu.', 'Tata mie dan risoles potong di mangkuk.', 'Siram dengan kuah panas dan daging.']
      },
      {
        category_id: 1,
        name: 'Nasi Uduk Betawi',
        origin_region: 'DKI Jakarta',
        cooking_time_minutes: 35,
        servings: 4,
        difficulty: 'Mudah',
        description: 'Nasi gurih harum beraroma santan, serai, dan daun salam.',
        ingredients: ['Beras, santan, serai, daun salam, cengkeh', 'Bawang goreng, semur tahu/telur'],
        instructions: ['Masak beras bersama santan dan rempah hingga matang.', 'Sajikan hangat dengan semur dan sambal.']
      },
      {
        category_id: 1,
        name: 'Mie Celor',
        origin_region: 'Sumatera Selatan',
        cooking_time_minutes: 30,
        servings: 3,
        difficulty: 'Sedang',
        description: 'Mie dengan kuah santan kaldu ebi dan udang yang kental dan gurih.',
        ingredients: ['Mie tebal', 'Udang & ebi sangrai', 'Santan & tepung terigu (pengental)', 'Telur rebus'],
        instructions: ['Rebus mie.', 'Buat kuah dari kaldu udang, santan, ebi, dan pengental terigu.', 'Siramkan kuah ke atas mie.']
      },
      {
        category_id: 1,
        name: 'Ayam Pop',
        origin_region: 'Sumatera Barat',
        cooking_time_minutes: 40,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Ayam rebus air kelapa yang digoreng sangat sebentar disajikan dengan sambal tomat rebus.',
        ingredients: ['1 ekor ayam pejantan (kupas kulit)', 'Air kelapa', 'Bawang putih, daun jeruk', 'Cabai merah & tomat (sambal)'],
        instructions: ['Rebus ayam dalam air kelapa dan bumbu hingga empuk.', 'Goreng sebentar dalam minyak panas (10 detik).', 'Sajikan dengan sambal tomat rebus.']
      },
      {
        category_id: 1,
        name: 'Nasi Padang Rames',
        origin_region: 'Sumatera Barat',
        cooking_time_minutes: 45,
        servings: 1,
        difficulty: 'Sedang',
        description: 'Kombinasi nasi putih dengan gulai nangka, sambal ijo, dan daun singkong rebus.',
        ingredients: ['Nasi putih', 'Gulai nangka muda', 'Sambal lado mudo (ijo)', 'Daun singkong rebus'],
        instructions: ['Tata nasi di piring.', 'Siram kuah gulai dan tambahkan sambal ijo serta daun singkong.']
      },
      {
        category_id: 2,
        name: 'Sup Brenebon',
        origin_region: 'Sulawesi Utara',
        cooking_time_minutes: 90,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Sup kacang merah tradisional dengan iga sapi kaya bumbu cengkeh dan pala.',
        ingredients: ['250g kacang merah', '500g iga sapi', 'Pala, cengkeh, merica, daun bawang'],
        instructions: ['Rebus iga dan kacang merah hingga empuk.', 'Masukkan bumbu tumis pala dan merica.', 'Sajikan hangat.']
      },
      {
        category_id: 1,
        name: 'Nasi Tutug Oncom',
        origin_region: 'Jawa Barat',
        cooking_time_minutes: 25,
        servings: 3,
        difficulty: 'Mudah',
        description: 'Nasi hangat yang diaduk dengan oncom bakar berpadu kencur dan terasi.',
        ingredients: ['Nasi hangat', 'Oncom bakar', 'Kencur, bawang merah, terasi, cabai'],
        instructions: ['Haluskan bumbu kencur dan sangrai bersama oncom hancur.', 'Aduk rata oncom ke dalam nasi hangat.']
      },
      {
        category_id: 3,
        name: 'Sate Lilit Bali',
        origin_region: 'Bali',
        cooking_time_minutes: 35,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Daging ikan/ayam cincang berbumbu basa genep yang dililitkan pada batang serai.',
        ingredients: ['400g daging ikan/ayam cincang', 'Santan kental, kelapa parut', 'Base genep Bali', 'Batang serai'],
        instructions: ['Campur daging cincang, kelapa, dan bumbu.', 'Lilitkan adonan pada batang serai.', 'Panggang hingga matang beraroma harum.']
      },
      {
        category_id: 1,
        name: 'Nasi Jamblang',
        origin_region: 'Jawa Barat',
        cooking_time_minutes: 30,
        servings: 2,
        difficulty: 'Mudah',
        description: 'Nasi khas Cirebon dibungkus daun jati disajikan dengan aneka lauk seperti sambal goreng balakutak.',
        ingredients: ['Nasi bungkus daun jati', 'Sambal cabai merah iris', 'Lauk pauk pilihan'],
        instructions: ['Bungkus nasi dengan daun jati agar harum.', 'Sajikan dengan sambal iris khas Cirebon.']
      },
      {
        category_id: 2,
        name: 'Soto Kudus',
        origin_region: 'Jawa Tengah',
        cooking_time_minutes: 45,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Soto kerbau atau ayam disajikan dalam mangkuk kecil dengan kuah bening kekuningan.',
        ingredients: ['Daging ayam/kerbau', 'Bawang putih goreng, tauge', 'Kunyit, jintan, kemiri'],
        instructions: ['Rebus daging dengan bumbu beraoma khas.', 'Sajikan dalam mangkuk kecil dengan taburan bawang putih goreng.']
      },
      {
        category_id: 1,
        name: 'Gado-Gado Jakarta',
        origin_region: 'DKI Jakarta',
        cooking_time_minutes: 30,
        servings: 3,
        difficulty: 'Mudah',
        description: 'Sayuran rebus, tahu, tempe, dan telur disiram saus kacang ulek mantap.',
        ingredients: ['Kangkung, tauge, lontong, tahu, tempe', 'Kacang tanah goreng, gula merah, asam jawa, terasi'],
        instructions: ['Rebus sayuran dan potong lontong.', 'Ulek bumbu kacang langsung di cobek.', 'Campur sayuran dengan bumbu.']
      },
      {
        category_id: 1,
        name: 'Palumara',
        origin_region: 'Sulawesi Selatan',
        cooking_time_minutes: 30,
        servings: 3,
        difficulty: 'Mudah',
        description: 'Sup ikan khas Makassar berkuah kuning dengan cita rasa asam segar dari asam jawa.',
        ingredients: ['500g ikan bandeng/kakap', 'Kunyit, asam jawa, cabai rawit utuh, daun kemangi'],
        instructions: ['Rebus air bersama kunyit dan air asam jawa.', 'Masukkan ikan dan cabai rawit utuh.', 'Tambahkan kemangi sebelum diangkat.']
      },
      {
        category_id: 1,
        name: 'Ayam Rica-Rica',
        origin_region: 'Sulawesi Utara',
        cooking_time_minutes: 40,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Olahan ayam tumis dengan bumbu pedas menggigit dari cabai dan serai.',
        ingredients: ['500g ayam', 'Cabai merah & rawit melimpah', 'Bawang merah, serai, daun jeruk, perasan jeruk nipis'],
        instructions: ['Goreng ayam setengah matang.', 'Tumis bumbu ricanya hingga harum.', 'Masukkan ayam dan aduk hingga bumbu meresap.']
      },
      {
        category_id: 1,
        name: 'Nasi Bogana',
        origin_region: 'Jawa Tengah',
        cooking_time_minutes: 45,
        servings: 2,
        difficulty: 'Sedang',
        description: 'Nasi gurih khas Tegal dibungkus daun pisang dengan lauk lengkap dendeng dan ayam suwir.',
        ingredients: ['Nasi gurih', 'Opor ayam suwir, dendeng ragi, sambal goreng ati'],
        instructions: ['Tata nasi gurih dan lauk pauk di atas daun pisang.', 'Bungkus rapat dan kukus sebentar sebelum disajikan.']
      },
      {
        category_id: 2,
        name: 'Soto Tangkar',
        origin_region: 'DKI Jakarta',
        cooking_time_minutes: 90,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Soto iga sapi berkuah santan berbumbu gurih kemerahan khas Betawi.',
        ingredients: ['500g iga sapi (tangkar)', 'Santan, kunyit, cabai merah, ketumbar', 'Tomat & daun bawang'],
        instructions: ['Rebus iga hingga empuk.', 'Tumis bumbu halus kemerahan lalu tuang santan.', 'Gabungkan dengan iga dan sajikan.']
      },
      {
        category_id: 1,
        name: 'Babi/Ayam Panggang Karo',
        origin_region: 'Sumatera Utara',
        cooking_time_minutes: 60,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Daging panggang rempah khas Karo disajikan dengan sup darah/bumbu khas dan sambal andaliman.',
        ingredients: ['500g daging pilihan', 'Andaliman, serai, bawang putih', 'Air jeruk nipis'],
        instructions: ['Ungkep daging dengan bumbu halus.', 'Panggang di atas bara api hingga harum.', 'Sajikan dengan sambal andaliman.']
      },
      {
        category_id: 4,
        name: 'Es Teler',
        origin_region: 'Jawa Tengah',
        cooking_time_minutes: 15,
        servings: 2,
        difficulty: 'Mudah',
        description: 'Minuman es segar berisi alpukat, nangka, dan kelapa muda disiram kental manis.',
        ingredients: ['Alpukat, nangka, kelapa muda', 'Es serut, susu kental manis, sirup gula'],
        instructions: ['Tata buah-buahan di mangkuk.', 'Beri es serut dan siram dengan susu kental manis.']
      },
      {
        category_id: 4,
        name: 'Es Cendol / Dawet',
        origin_region: 'Jawa Barat',
        cooking_time_minutes: 30,
        servings: 4,
        difficulty: 'Mudah',
        description: 'Minuman cendol tepung beras kenyal beraroma pandan disajikan dengan santan dan gula merah.',
        ingredients: ['Cendol hijau', 'Santan matang', 'Sirup gula merah melaka', 'Es batu'],
        instructions: ['Masukan sirup gula merah ke gelas.', 'Beri cendol, es batu, dan tuang santan di atasnya.']
      },
      {
        category_id: 1,
        name: 'Tinutuan (Bubur Manado)',
        origin_region: 'Sulawesi Utara',
        cooking_time_minutes: 40,
        servings: 4,
        difficulty: 'Mudah',
        description: 'Bubur beras sehat campuran labu kuning, jagung manis, bayam, dan kemangi.',
        ingredients: ['Beras, labu kuning, jagung manis, kangkung, bayam, kemangi', 'Ikan asin & sambal roa'],
        instructions: ['Masak beras dan labu kuning hingga lembut.', 'Masukkan jagung dan sayuran.', 'Sajikan dengan pelengkap ikan asin.']
      },
      {
        category_id: 1,
        name: 'Nasi Bekepor',
        origin_region: 'Kalimantan Timur',
        cooking_time_minutes: 45,
        servings: 3,
        difficulty: 'Sedang',
        description: 'Nasi liwet khas Kutai yang dimasak dengan rempah, minyak sayur, dan gulai daging.',
        ingredients: ['Beras, daun salam, kemangi, rempah', 'Daging masak gulai'],
        instructions: ['Masak nasi dalam kuali dengan rempah.', 'Aduk dengan daun kemangi sebelum diangkat.', 'Sajikan dengan gulai daging.']
      },
      {
        category_id: 2,
        name: 'Soto Padang',
        origin_region: 'Sumatera Barat',
        cooking_time_minutes: 60,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Soto berkuah kaldu sapi bening dengan irisan daging sapi garing renyah dan perkedel.',
        ingredients: ['Daging sapi digoreng garing', 'Soun, perkedel kentang', 'Pala, pekak, kapulaga'],
        instructions: ['Buat kaldu dari rebusan daging.', 'Goreng irisan daging hingga renyah.', 'Tata soun dan daging di mangkuk, siram kuah.']
      },
      {
        category_id: 1,
        name: 'Nasi Dagang',
        origin_region: 'Kepulauan Riau',
        cooking_time_minutes: 50,
        servings: 3,
        difficulty: 'Sedang',
        description: 'Nasi kukus santan yang disajikan dengan kari ikan tongkol dan kelapa goreng.',
        ingredients: ['Beras, santan, halia, bawang merah', 'Ikan tongkol masak kari'],
        instructions: ['Kukus beras bersama santan dan bumbu aromatik.', 'Sajikan dengan kuah kari ikan tongkol.']
      },
      {
        category_id: 1,
        name: 'Tahu Tek Surabaya',
        origin_region: 'Jawa Timur',
        cooking_time_minutes: 20,
        servings: 2,
        difficulty: 'Mudah',
        description: 'Tahu goreng setengah matang, telur, dan lontong digunting disiram bumbu petis manis gurih.',
        ingredients: ['Tahu, telur, lontong, tauge', 'Petis udang khas Jatim, kacang tanah, bawang putih, cabai'],
        instructions: ['Goreng tahu dan telur dadar.', 'Ulek bumbu petis dan kacang.', 'Gunting-gunting tahu dan lontong lalu siram bumbu.']
      },
      {
        category_id: 1,
        name: 'Nasi Goreng Kampung',
        origin_region: 'Jawa Tengah',
        cooking_time_minutes: 15,
        servings: 2,
        difficulty: 'Mudah',
        description: 'Nasi goreng tradisional simpel dengan bumbu terasi, bawang, dan telur suwir.',
        ingredients: ['Nasi dingin', 'Bawang merah, bawang putih, terasi bakar, cabai', 'Telur & ayam suwir'],
        instructions: ['Tumis bumbu ulek terasi hingga harum.', 'Masukkan telur dan nasi dingin.', 'Aduk cepat dengan api besar.']
      },
      {
        category_id: 1,
        name: 'Ikan Bakar Rica',
        origin_region: 'Sulawesi Utara',
        cooking_time_minutes: 30,
        servings: 3,
        difficulty: 'Mudah',
        description: 'Ikan laut segar yang dibakar berbalut bumbu rica pedas mantap.',
        ingredients: ['1 ekor ikan kakap/bawal', 'Bumbu rica (cabai, bawang, jahe, jeruk nipis)'],
        instructions: ['Bersihkan ikan dan beri perasan jeruk nipis.', 'Bakar ikan sambil diolesi bumbu rica halus hingga matang.']
      },
      {
        category_id: 4,
        name: 'Kue Serabi Bandung',
        origin_region: 'Jawa Barat',
        cooking_time_minutes: 25,
        servings: 4,
        difficulty: 'Sedang',
        description: 'Kue tradisional dari tepung beras dan santan yang dimasak dalam cetakan tanah liat.',
        ingredients: ['Tepung beras, santan, ragi', 'Kinca gula merah / topping oncom'],
        instructions: ['Campur adonan tepung beras dan ragi.', 'Tuang ke cetakan tanah liat panas.', 'Sajikan dengan kinca gula merah manis.']
      }
    ];

    // Format data agar sesuai kolom DB (JSON stringify untuk ingredients & instructions)
    const formattedRecipes = rawRecipes.map((item) => ({
      category_id: item.category_id,
      name: item.name,
      origin_region: item.origin_region,
      cooking_time_minutes: item.cooking_time_minutes,
      servings: item.servings,
      difficulty: item.difficulty,
      description: item.description,
      ingredients: JSON.stringify(item.ingredients),
      instructions: JSON.stringify(item.instructions),
      created_at: new Date()
    }));

    await queryInterface.bulkInsert('recipes', formattedRecipes);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('recipes', null, {});
    await queryInterface.bulkDelete('categories', null, {});
  }
};

if (require.main === module) {
  const pool = require('../config/db');

  const runSeeder = async () => {
    try {
      // Panggil fungsi up bawaan seeder
      await module.exports.up({
        bulkInsert: async (tableName, data) => {
          if (tableName === 'categories') {
            for (const item of data) {
              await pool.query(
                `INSERT INTO categories (id, name) VALUES ($1, $2) ON CONFLICT (id) DO NOTHING`,
                [item.id, item.name]
              );
            }
          } else if (tableName === 'recipes') {
            for (const item of data) {
              await pool.query(
                `INSERT INTO recipes (category_id, name, origin_region, cooking_time_minutes, servings, difficulty, description, ingredients, instructions)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
                [
                  item.category_id,
                  item.name,
                  item.origin_region,
                  item.cooking_time_minutes,
                  item.servings,
                  item.difficulty,
                  item.description,
                  JSON.stringify(item.ingredients),
                  JSON.stringify(item.instructions)
                ]
              );
            }
          }
        }
      });

      console.log('Seeding 50 Data Resep Berhasil!');
      process.exit(0);
    } catch (err) {
      console.error('Seeding Gagal:', err);
      process.exit(1);
    }
  };

  runSeeder();
}