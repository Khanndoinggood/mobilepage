import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CategoryNav } from './components/CategoryNav';
import { ListingCard } from './components/ListingCard';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { useLanguage } from './context/LanguageContext';

const featuredListings = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1609869882537-6a860e45a0d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'vegetables',
    variety: 'Bulk Order Ready',
    price: '10,000៛',
    unit: 'kg',
    quantityAvailable: '1,200',
    location: 'phnomPenh',
    postedTime: '20m ago',
    seller: { name: 'Dara Keo', role: 'middleman' },
    featured: true,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1634731201932-9bd92839bea2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'leafyGreens',
    variety: 'Fresh from Farm',
    price: '12,000៛',
    unit: 'kg',
    quantityAvailable: '850',
    location: 'siemReap',
    postedTime: '2h ago',
    seller: { name: 'Sophea San', role: 'farmer' },
    featured: true,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1643622226325-2ecb88acf189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'vegetables',
    variety: 'Export Quality',
    price: '16,000៛',
    unit: 'kg',
    quantityAvailable: '5,000',
    location: 'battambang',
    postedTime: '45m ago',
    seller: { name: 'Borey Vith', role: 'middleman' },
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1613743983303-b3e89f8a2b80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'vegetables',
    variety: 'Purple & White',
    price: '14,000៛',
    unit: 'kg',
    quantityAvailable: '300',
    location: 'phnomPenh',
    postedTime: '1h ago',
    seller: { name: 'Chanthou Ly', role: 'farmer' },
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1665315302321-46989ca7829a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'leafyGreens',
    variety: 'Premium Mix',
    price: '20,000៛',
    unit: 'kg',
    quantityAvailable: '150',
    location: 'siemReap',
    postedTime: '3h ago',
    seller: { name: 'Vibol Meas', role: 'farmer' },
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1657012784624-c6ecc5031918?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'other',
    variety: 'Mixed Harvest',
    price: '48,000៛',
    unit: 'kg',
    quantityAvailable: '50',
    location: 'battambang',
    postedTime: '10m ago',
    seller: { name: 'Srey Mao', role: 'middleman' },
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1717959159782-98c42b1d4f37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'rootVegetables',
    variety: 'Sweet & Crunchy',
    price: '8,000៛',
    unit: 'kg',
    quantityAvailable: '2,500',
    location: 'phnomPenh',
    postedTime: '5h ago',
    seller: { name: 'Kosal Sun', role: 'farmer' },
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1631021967261-c57ee4dfa9bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'vegetables',
    variety: 'Vine Ripened',
    price: '12,000៛',
    unit: 'kg',
    quantityAvailable: '450',
    location: 'sihanoukville',
    postedTime: '30m ago',
    seller: { name: 'Nita Phann', role: 'farmer' },
  },
  {
    id: 9,
    image: '',
    category: 'rice',
    variety: 'Looking for 5 Tons',
    price: '3,200',
    unit: 'kg',
    quantityAvailable: '5,000',
    location: 'battambang',
    postedTime: '15m ago',
    seller: { name: 'Sopheak Tran', role: 'buyer' },
    type: 'demand',
  },
  {
    id: 10,
    image: '',
    category: 'mango',
    variety: 'Export Grade Needed',
    price: '',
    unit: 'kg',
    quantityAvailable: '2,000',
    location: 'siemReap',
    postedTime: '1h ago',
    seller: { name: 'Vichea Long', role: 'middleman' },
    type: 'demand',
  },
];

export default function App() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <Header />
      <SearchBar />
      <CategoryNav />
      <MobileBottomNav />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 font-battambang">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-dangrek text-gray-900">{t('featuredProducts')}</h2>
          <a href="#" className="text-green-600 hover:underline font-bold text-sm">{t('viewAll')}</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-dangrek text-gray-900">{t('freshArrivals')}</h2>
          <a href="#" className="text-green-600 hover:underline font-bold text-sm">{t('viewAll')}</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredListings.slice(0, 4).map((listing) => (
            <ListingCard key={`recent-${listing.id}`} {...listing} featured={false} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
