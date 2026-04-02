import { Routes, Route } from 'react-router-dom'
import { PasswordGate } from './components/auth/PasswordGate'
import { MainLayout } from './components/layout/MainLayout'
import { StoreProvider } from './context/StoreContext'
import { HomePage } from './pages/HomePage'
import { ShopPage } from './pages/ShopPage'
import { CollectionsPage } from './pages/CollectionsPage'
import { CollectionDetailPage } from './pages/CollectionDetailPage'
import { ProductPage } from './pages/ProductPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { FAQPage } from './pages/FAQPage'
import { PolicyPage } from './pages/PolicyPage'
import { TrackOrderPage } from './pages/TrackOrderPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <PasswordGate>
      <StoreProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/collections/:handle" element={<CollectionDetailPage />} />
            <Route path="/products/:handle" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/policies/:slug" element={<PolicyPage />} />
            <Route path="/track-order" element={<TrackOrderPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </StoreProvider>
    </PasswordGate>
  )
}
