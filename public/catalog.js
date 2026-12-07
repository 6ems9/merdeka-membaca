const gutenberg = 'Project Gutenberg';

function ebook(id, title, author, lang, category, age, level, tags, cover, description) {
  return {
    id: String(id), title, author, lang, category, age, level, tags, cover, description,
    source: gutenberg, access: 'publicDomain',
    url: `https://www.gutenberg.org/ebooks/${id}`,
    read: `https://www.gutenberg.org/cache/epub/${id}/pg${id}-images.html`,
    download: `https://www.gutenberg.org/ebooks/${id}.epub3.images`,
  };
}

const malaySearch = new URL('https://ms.wikisource.org/wiki/Khas:Gelintar');
malaySearch.searchParams.set('search', 'Hikayat Hang Tuah');

export const books = [
  ebook(11, "Alice’s Adventures in Wonderland", 'Lewis Carroll', 'en', 'children', 'kids', 'primary', ['adventure', 'imagination'], 'alice', [
    'Ikuti Alice menjelajahi dunia ajaib setelah ia mengejar seekor kelinci putih.',
    'Follow Alice into a fantastical world after she chases a white rabbit.',
  ]),
  {
    id: 'hang-tuah', title: 'Hikayat Hang Tuah', author: 'Anonim', lang: 'ms', category: 'literature',
    age: 'teen', level: 'secondary', tags: ['adventure', 'heritage'], cover: 'ship', source: 'Wikisumber Melayu',
    access: 'sourceSearch', url: malaySearch.href,
    description: ['Hikayat Melayu tentang Hang Tuah, pelayaran, dan Kesultanan Melaka.', 'A traditional Malay epic about Hang Tuah, seafaring, and the Malacca Sultanate.'],
  },
  {
    id: 'biology-2e', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas & Jung Choi', lang: 'en',
    category: 'science', age: 'adult', level: 'university', tags: ['biology', 'textbook'], cover: 'biology',
    source: 'OpenStax', access: 'open', url: 'https://openstax.org/details/books/biology-2e',
    read: 'https://openstax.org/books/biology-2e/pages/1-introduction',
    description: ['Buku teks terbuka yang membahas sel, genetika, evolusi, dan ekologi.', 'An open textbook covering cells, genetics, evolution, and ecology.'],
  },
  ebook(74, 'The Adventures of Tom Sawyer', 'Mark Twain', 'en', 'literature', 'teen', 'secondary', ['adventure', 'classics'], 'tom', [
    'Petualangan Tom dan kawan-kawannya di sebuah kota kecil di tepi Sungai Mississippi.',
    'Tom and his friends find adventure in a small town along the Mississippi River.',
  ]),
  {
    id: 'uud-1945', title: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', author: 'Republik Indonesia',
    lang: 'id', category: 'history', age: 'teen', level: 'secondary', tags: ['civics', 'heritage'], cover: 'plum',
    source: 'Wikisumber Indonesia', access: 'publicDocument',
    url: 'https://id.wikisource.org/wiki/Undang-Undang_Dasar_Negara_Republik_Indonesia_Tahun_1945',
    read: 'https://id.wikisource.org/wiki/Undang-Undang_Dasar_Negara_Republik_Indonesia_Tahun_1945',
    description: ['Teks konstitusi Republik Indonesia untuk pembelajaran kewarganegaraan.', 'The Constitution of Indonesia for civics and constitutional studies.'],
  },
  ebook(34647, 'Letters of a Javanese Princess', 'Raden Adjeng Kartini', 'en', 'history', 'teen', 'secondary', ['civics', 'heritage'], 'rose', [
    'Surat-surat Kartini dalam terjemahan bahasa Inggris, termasuk pandangannya tentang pendidikan.',
    'Kartini’s letters in English translation, including her reflections on education.',
  ]),
  ebook(28885, 'Max und Moritz', 'Wilhelm Busch', 'de', 'children', 'kids', 'primary', ['humor', 'classics'], 'orange'),
  ebook(17482, 'Le Tour du monde en quatre-vingts jours', 'Jules Verne', 'fr', 'literature', 'teen', 'secondary', ['adventure', 'classics'], 'teal'),
  ebook(64317, 'The Great Gatsby', 'F. Scott Fitzgerald', 'en', 'literature', 'adult', 'general', ['classics'], 'navy'),
  ebook(1342, 'Pride and Prejudice', 'Jane Austen', 'en', 'literature', 'adult', 'general', ['classics'], 'rose'),
  ebook(84, 'Frankenstein; Or, The Modern Prometheus', 'Mary Wollstonecraft Shelley', 'en', 'literature', 'teen', 'secondary', ['classics', 'imagination'], 'teal'),
  ebook(14838, 'The Tale of Peter Rabbit', 'Beatrix Potter', 'en', 'children', 'preschool', 'early', ['animals', 'classics'], 'teal', [
    'Cerita bergambar pendek untuk dibacakan bersama anak tentang kelinci yang menjelajahi kebun.', 'A short illustrated read-aloud about a rabbit who sneaks into a garden.',
  ]),
  ebook(16, 'Peter Pan', 'J. M. Barrie', 'en', 'children', 'kids', 'primary', ['adventure', 'imagination'], 'plum'),
  ebook(113, 'The Secret Garden', 'Frances Hodgson Burnett', 'en', 'children', 'kids', 'primary', ['classics', 'nature'], 'teal'),
  ebook(19994, 'Aesop’s Fables', 'Aesop', 'en', 'children', 'kids', 'primary', ['classics', 'animals'], 'orange'),
  ebook(120, 'Treasure Island', 'Robert Louis Stevenson', 'en', 'children', 'teen', 'primary', ['adventure', 'classics'], 'navy'),
  ebook(2701, 'Moby Dick; Or, The Whale', 'Herman Melville', 'en', 'literature', 'adult', 'general', ['adventure', 'animals'], 'navy'),
  ebook(2000, 'Don Quijote', 'Miguel de Cervantes Saavedra', 'es', 'literature', 'adult', 'general', ['classics', 'humor'], 'orange'),
  ebook(100, 'The Complete Works of William Shakespeare', 'William Shakespeare', 'en', 'literature', 'adult', 'general', ['classics', 'theatre'], 'plum'),
  ebook(135, 'Les Misérables', 'Victor Hugo', 'en', 'literature', 'adult', 'general', ['classics', 'civics'], 'rose'),
  ebook(2554, 'Crime and Punishment', 'Fyodor Dostoyevsky', 'en', 'literature', 'adult', 'general', ['classics'], 'navy'),
  ebook(2600, 'War and Peace', 'Leo Tolstoy', 'en', 'literature', 'adult', 'general', ['classics', 'heritage'], 'orange'),
  ebook(1228, 'On the Origin of Species', 'Charles Darwin', 'en', 'science', 'adult', 'university', ['biology', 'nature'], 'teal'),
  ebook(5001, 'The Variation of Animals and Plants under Domestication', 'Charles Darwin', 'en', 'science', 'adult', 'university', ['biology', 'animals'], 'rose'),
  ebook(30155, 'The Elements of Style', 'William Strunk Jr.', 'en', 'education', 'teen', 'secondary', ['writing', 'textbook'], 'navy'),
  ebook(10615, 'The Practice and Science of Drawing', 'Harold Speed', 'en', 'skills', 'teen', 'general', ['art'], 'orange'),
  ebook(1232, 'The Prince', 'Niccolò Machiavelli', 'en', 'history', 'adult', 'university', ['civics', 'classics'], 'plum'),
  ebook(3300, 'An Inquiry into the Nature and Causes of the Wealth of Nations', 'Adam Smith', 'en', 'skills', 'adult', 'university', ['economics', 'classics'], 'teal'),
  ebook(2680, 'Meditations', 'Marcus Aurelius', 'en', 'skills', 'adult', 'general', ['philosophy', 'classics'], 'navy'),
  ebook(1497, 'The Republic', 'Plato', 'en', 'education', 'adult', 'university', ['philosophy', 'civics'], 'orange'),
  ebook(2814, 'Dubliners', 'James Joyce', 'en', 'literature', 'adult', 'general', ['classics'], 'rose'),
];

export const sources = [
  { name: 'Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/', icon: 'book', tone: 'lilac', text: ['Buku klasik dan karya domain publik dalam berbagai bahasa.', 'Classics and public-domain works in many languages.'] },
  { name: 'SIBI Kemendikbud', url: 'https://buku.kemdikbud.go.id/', icon: 'graduation', tone: 'mint', text: ['Buku pelajaran dan bacaan dari Sistem Informasi Perbukuan Indonesia.', 'Textbooks and reading materials from Indonesia’s official book portal.'] },
  { name: 'OpenStax', url: 'https://openstax.org/subjects', icon: 'flask', tone: 'peach', text: ['Buku teks terbuka untuk sekolah dan perguruan tinggi.', 'Open textbooks for school and university.'] },
  { name: 'Wikisumber', url: 'https://wikisource.org/', icon: 'layers', tone: 'lilac', text: ['Karya sastra dan dokumen sumber dalam berbagai bahasa.', 'Literary works and primary-source documents in many languages.'] },
  { name: 'Standard Ebooks', url: 'https://standardebooks.org/ebooks', icon: 'book', tone: 'mint', text: ['Edisi digital karya klasik domain publik yang disunting ulang.', 'Carefully edited digital editions of public-domain classics.'] },
  { name: 'Open Book Publishers', url: 'https://www.openbookpublishers.com/books', icon: 'graduation', tone: 'peach', text: ['Buku akademik akses terbuka dari berbagai bidang.', 'Open-access academic books across disciplines.'] },
  { name: 'DOAB', url: 'https://www.doabooks.org/', icon: 'globe', tone: 'lilac', text: ['Indeks buku ilmiah akses terbuka dari penerbit di seluruh dunia.', 'A global index of open-access scholarly books.'] },
  { name: 'African Storybook', url: 'https://www.africanstorybook.org/', icon: 'smile', tone: 'mint', text: ['Cerita anak bergambar dalam berbagai bahasa Afrika.', 'Illustrated children’s stories in many African languages.'] },
  { name: 'Global Digital Library', url: 'https://digitallibrary.io/', icon: 'globe', tone: 'peach', text: ['Bacaan awal multibahasa untuk anak dan keluarga.', 'Multilingual early reading materials for children and families.'] },
];
