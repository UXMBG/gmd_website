"use client"
import SectionHeading from '../SectionHeading'
import ConsultationCard from './ConsultationCard'
import ConsultationContent from './ConsultationContent'

const ConsultationSection = () => {
  return (
    <section className="py-12 mx-10 bg-white">
      <SectionHeading
        sectiontitle="Your Concern Is Our Priority"
        subtitle="Your comfort, safety, and satisfaction always come first with us."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mt-6">
        <ConsultationCard />
        <ConsultationContent />
      </div>
    </section>
  )
}

export default ConsultationSection