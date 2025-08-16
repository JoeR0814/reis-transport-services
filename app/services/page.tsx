'use client';

import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';

export default function Services() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Our Services | Reis Transporting Services</title>
        <meta name="description" content="Professional transportation services including general freight hauling with our 2005 Chevy 2500HD Duramax Diesel and 30-foot gooseneck trailer." />
      </Head>

      {/* Hero Section */}
      <div className="bg-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl">Professional transportation solutions tailored to your needs</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Service 1 */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4">
              <Image
                src="/IMG_2820.JPEG"
                alt="General Freight Transport"
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            <h2 className="text-2xl font-bold mb-4">General Freight</h2>
            <p className="text-gray-700 mb-4">
              We specialize in the safe and secure transportation of general goods that fit on our 30-foot gooseneck trailer. Our services include:
            </p>
            <ul className="list-disc pl-5 text-gray-700 space-y-2 mb-6">
              <li>Small to medium-sized equipment transport</li>
              <li>Construction materials hauling</li>
              <li>Agricultural equipment transport</li>
              <li>Residential and commercial moving assistance</li>
              <li>And more!</li>
            </ul>
          </div>

          {/* Service 2 */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4">
              <Image
                src="/IMG_2712.JPEG"
                alt="Equipment Details"
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            <h2 className="text-2xl font-bold mb-4">Our Equipment</h2>
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2">2005 Chevy 2500HD Duramax Diesel</h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-1 mb-4">
                <li>Powerful diesel engine for heavy loads</li>
                <li>Reliable performance for long hauls</li>
                <li>Regularly maintained for optimal operation</li>
              </ul>
              
              <h3 className="font-semibold text-lg mb-2 mt-6">30-Foot Gooseneck Trailer</h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>Spacious 30-foot deck</li>
                <li>Gooseneck design for better weight distribution</li>
                <li>Ideal for a variety of cargo types</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Service Area */}
        <div className="mt-16 bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6">Service Area</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-700 mb-4">
                We proudly serve the following areas and beyond. Contact us to see if we can accommodate your location.
              </p>
              <ul className="grid grid-cols-2 gap-2 text-gray-700">
                <li>• Local Deliveries</li>
                <li>• Regional Hauling</li>
                <li>• Statewide Transport</li>
                <li>• Cross-Country</li>
              </ul>
            </div>
            <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/IMG_3280.JPEG"
                alt="Reis Transporting Truck and Trailer"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-blue-900 opacity-20"></div>
              <p className="text-gray-500 italic">Service area map coming soon</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-blue-700 text-white p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Need a Quote?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Contact us today to discuss your transportation needs and get a free, no-obligation quote.
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-white text-blue-800 px-8 py-3 rounded-md font-bold hover:bg-blue-100 transition"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
