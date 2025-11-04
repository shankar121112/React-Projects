import Image from 'next/image';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import FAQAccordion from '@/components/FAQAccordion';

const FUEPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh]">
        <Image
          src="/images/procedures/fue-hero.jpg"
          alt="FUE Hair Transplant"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              FUE Hair Transplant
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">
              Advanced follicular unit extraction technique delivering natural-looking results with minimal scarring
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">What is FUE Hair Transplant?</h2>
              <p className="text-gray-600 mb-4">
                Follicular Unit Extraction (FUE) is a modern hair transplant technique where individual
                hair follicles are extracted from the donor area and transplanted to areas experiencing
                hair loss. This minimally invasive procedure leaves no linear scar and provides
                natural-looking results.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-500 mt-1 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Minimal visible scarring</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-500 mt-1 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Quick recovery time</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-500 mt-1 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Natural-looking results</span>
                </li>
              </ul>
            </div>
            <div className="relative h-[400px]">
              <Image
                src="/images/procedures/fue-diagram.jpg"
                alt="FUE Procedure Diagram"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">The FUE Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-blue-600 text-2xl font-bold mb-4">01</div>
              <h3 className="text-xl font-semibold mb-4">Consultation & Planning</h3>
              <p className="text-gray-600">
                Initial assessment of your hair loss, designing the hairline, and creating a
                personalized treatment plan.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-blue-600 text-2xl font-bold mb-4">02</div>
              <h3 className="text-xl font-semibold mb-4">Follicle Extraction</h3>
              <p className="text-gray-600">
                Individual follicles are carefully extracted from the donor area using specialized
                micro-punches.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-blue-600 text-2xl font-bold mb-4">03</div>
              <h3 className="text-xl font-semibold mb-4">Implantation</h3>
              <p className="text-gray-600">
                The extracted follicles are precisely implanted into the recipient area following the
                planned design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Before & After Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Add your before/after image components here */}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions About FUE
          </h2>
          <FAQAccordion />
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Book Your FUE Consultation</h2>
          <BookingForm />
        </div>
      </section>
    </div>
  );
};

export default FUEPage;