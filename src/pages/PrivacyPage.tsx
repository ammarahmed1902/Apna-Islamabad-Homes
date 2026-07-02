import PageHero from '../components/PageHero';
import FadeInSection from '../components/FadeInSection';
import { COMPANY } from '../data';

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Privacy Policy' }]}
        title="Privacy Policy"
        subtitle={`How ${COMPANY.name} collects, uses, and protects your information.`}
        image="https://images.pexels.com/photos/618158/pexels-photo-618158.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />
      <FadeInSection>
        <section className="section-pad">
          <div className="container-luxury max-w-3xl prose prose-gray">
            <p className="text-gray-600 leading-relaxed mb-4">
              {COMPANY.name} (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This policy explains how we handle personal information when you use our website or contact us about property services.
            </p>
            <h2 className="font-poppins font-bold text-[#0A2342] text-xl mt-8 mb-3">Information We Collect</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We may collect your name, phone number, email address, property preferences, and messages submitted through our contact, agent inquiry, and list-your-property forms.
            </p>
            <h2 className="font-poppins font-bold text-[#0A2342] text-xl mt-8 mb-3">How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use your information to respond to inquiries, provide property consultation, process listing requests, and improve our services. We do not sell your personal data to third parties.
            </p>
            <h2 className="font-poppins font-bold text-[#0A2342] text-xl mt-8 mb-3">Contact</h2>
            <p className="text-gray-600 leading-relaxed">
              For privacy-related questions, contact us at {COMPANY.email} or {COMPANY.address}.
            </p>
          </div>
        </section>
      </FadeInSection>
    </main>
  );
}
