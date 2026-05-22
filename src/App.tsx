import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import { LanguageProvider } from './context/Language'
import { QueryClientWrapper } from './lib/queryClient'
import HomePage from './modules/HomePage/Component'
import InsuranceInfo from './modules/InsuranceInfo/InsuranceInfo'
import { QuotationPage } from './modules/QuotationPage'
import QuotesListing from './modules/QuotesListing/QuotesListing'
import {
    AboutUs,
    ContactUs,
    FreqAskQuestion,
    PrivacyPolicy,
    TermsAndConditions,
} from './pages'

function App() {
    return (
        <QueryClientWrapper>
            <LanguageProvider>
                <BrowserRouter>
                    <Routes>
                        <Route element={<MainLayout />}>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/test" element={<HomePage />} />
                            <Route
                                path="/insurance-info"
                                element={<InsuranceInfo />}
                            />

                            {/* Quotation Listing */}
                            <Route
                                path="/quotes-listing"
                                element={<QuotesListing />}
                            />
                            <Route
                                path="/quotation"
                                element={<QuotationPage />}
                            />

                            {/* Static Pages */}
                            <Route
                                path="/terms-and-conditions"
                                element={<TermsAndConditions />}
                            />
                            <Route
                                path="/privacy-policy"
                                element={<PrivacyPolicy />}
                            />
                            <Route path="/contact-us" element={<ContactUs />} />
                            <Route path="/about-us" element={<AboutUs />} />
                            <Route
                                path="/frequently-asked-question"
                                element={<FreqAskQuestion />}
                            />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </LanguageProvider>
        </QueryClientWrapper>
    )
}

export default App
