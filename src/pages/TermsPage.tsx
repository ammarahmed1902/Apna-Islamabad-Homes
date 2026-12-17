import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import FadeInSection from '../components/FadeInSection';
import { COMPANY } from '../data';

export default function TermsPage() {
  return (
    <main>
      <PageMeta title="Terms & Conditions" />
      <PageHero
        crumbs={[{ label: 'Terms & Conditions' }]}
        title="Terms & Conditions"
        subtitle={`Terms governing use of the ${COMPANY.name} website and services.`}
        image="/logo-footer.png"
      />
      <FadeInSection>
        <section className="section-pad">
          <div className="container-luxury max-w-3xl">
            <p className="text-gray-600 leading-relaxed mb-4">
              By using this website, you agree to these terms. {COMPANY.name} provides real estate brokerage, investment consultancy, and related property services in Islamabad, Pakistan.
            </p>
            <h2 className="font-poppins font-bold text-[#0A2342] text-xl mt-8 mb-3">Property Listings</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Listings are provided for informational purposes. Availability, pricing, and specifications are subject to verification and may change without notice. We recommend independent legal and technical verification before any transaction.
            </p>
            <h2 className="font-poppins font-bold text-[#0A2342] text-xl mt-8 mb-3">Professional Services</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our agents provide guidance based on market expertise. Final investment and purchase decisions remain the client&apos;s responsibility. Commission and service terms are agreed upon before engagement.
            </p>
            <h2 className="font-poppins font-bold text-[#0A2342] text-xl mt-8 mb-3">Contact</h2>
            <p className="text-gray-600 leading-relaxed">
              Questions about these terms: {COMPANY.email} | {COMPANY.phone}
            </p>
          </div>
        </section>
      </FadeInSection>
    </main>
  );
}
