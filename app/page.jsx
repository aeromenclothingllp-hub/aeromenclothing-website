import GradientHeader from '@/components/shared/GradientHeader'
import SolidHeader from '@/components/shared/SolidHeader'
import Footer from '@/components/shared/Footer'
import React from 'react'
import Services from '@/components/user/home/services'
import Testimonials from '@/components/user/home/testimonials'
import Collections from '@/components/user/home/collections'
import GridSection from '@/components/user/home/gridsection'
import PartnerLogo from '@/components/user/home/partnerlogo'

const page = () => {
  return (
    <div>
    <GradientHeader />
    <GridSection />
    <Collections />
    <Services />
    <Testimonials />
    <PartnerLogo/>
    <Footer />
    </div>
  )
}

export default page