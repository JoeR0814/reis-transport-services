'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
	return (
		<div>
			{/* Hero Section */}
			<header className='bg-blue-700 text-white'>
				<div
					className='max-w-7xl mx-auto px-4 Feedback submitted
        sm:px-6 lg:px-8 py-20 md:py-32'
				>
					<div className='grid md:grid-cols-2 gap-12 items-center'>
						<div>
							<h1 className='text-4xl md:text-5xl font-bold mb-6'>
								Reliable Transportation Solutions
							</h1>
							<p className='text-xl mb-8'>
								Professional, efficient, and dependable transport services for all your general
								goods needs.
							</p>
							<div className='flex flex-col sm:flex-row gap-4'>
								<Link
									href='/contact'
									className='bg-white text-blue-800 px-8 py-3 rounded-md font-bold text-center hover:bg-blue-100 transition'
								>
									Get a Free Quote
								</Link>
								<Link
									href='/services'
									className='border-2 border-white text-white px-8 py-3 rounded-md font-bold text-center hover:bg-blue-600 transition'
								>
									Our Services
								</Link>
							</div>
						</div>
						<div className='relative h-80 md:h-96 rounded-lg overflow-hidden shadow-xl'>
							<Image
								src='/IMG_4609.JPEG'
								alt='2005 Chevy 2500HD Duramax with 30-foot gooseneck trailer'
								fill
								className='object-cover'
								priority
								sizes='(max-width: 768px) 100vw, 50vw'
							/>
							<div className='absolute inset-0 bg-blue-900 opacity-20'></div>
						</div>
					</div>
				</div>
			</header>

			{/* Services Section */}
			<section className='py-16 bg-white'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='text-center mb-12'>
						<h2 className='text-3xl font-bold text-gray-900 mb-4'>Our Services</h2>
						<div className='w-20 h-1 bg-blue-600 mx-auto'></div>
					</div>

					<div className='grid md:grid-cols-3 gap-8'>
						<div className='bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition'>
							<div className='bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto'>
								<svg
									className='w-8 h-8 text-blue-600'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
									xmlns='http://www.w3.org/2000/svg'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
									/>
								</svg>
							</div>
							<h3 className='text-xl font-semibold mb-2 text-center'>General Freight</h3>
							<p className='text-gray-600 text-center'>
								Safe and secure transportation of general goods that fit on our 30-foot gooseneck
								trailer.
							</p>
						</div>

						<div className='bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition'>
							<div className='bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto'>
								<svg
									className='w-8 h-8 text-blue-600'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
									xmlns='http://www.w3.org/2000/svg'
								>
									<path d='M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z' />
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0'
									/>
								</svg>
							</div>
							<h3 className='text-xl font-semibold mb-2 text-center'>Equipment</h3>
							<p className='text-gray-600 text-center'>
								2005 Chevy 2500HD Duramax Diesel with a 30-foot gooseneck trailer for your hauling
								needs.
							</p>
						</div>

						<div className='bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition'>
							<div className='bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto'>
								<svg
									className='w-8 h-8 text-blue-600'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
									xmlns='http://www.w3.org/2000/svg'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
									/>
								</svg>
							</div>
							<h3 className='text-xl font-semibold mb-2 text-center'>Reliable Service</h3>
							<p className='text-gray-600 text-center'>
								Dedicated to on-time deliveries and excellent customer service for every job.
							</p>
						</div>
					</div>

					<div className='text-center mt-12'>
						<Link
							href='/services'
							className='inline-block bg-blue-700 text-white px-8 py-3 rounded-md font-bold hover:bg-blue-800 transition'
						>
							View All Services
						</Link>
					</div>
				</div>
			</section>

			{/* About Section */}
			<section className='py-16 bg-gray-100'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='grid md:grid-cols-2 gap-12 items-center'>
						<div className='relative h-80 md:h-96 rounded-lg overflow-hidden shadow-xl'>
							<Image
								src='/IMG_3424.JPEG'
								alt='Reis Transporting truck and trailer'
								fill
								className='object-cover'
								sizes='(max-width: 768px) 100vw, 50vw'
							/>
							<div className='absolute inset-0 bg-blue-900 opacity-20'></div>
						</div>
						<div>
							<h2 className='text-3xl font-bold text-gray-900 mb-6'>
								About Reis Transporting Services
							</h2>
							<div className='w-20 h-1 bg-blue-600 mb-6'></div>
							<p className='text-gray-700 mb-6'>
								With years of experience in the transportation industry, Reis Transporting Services
								is committed to providing reliable and efficient hauling solutions. Our 2005 Chevy
								2500HD Duramax Diesel paired with a 30-foot gooseneck trailer allows us to handle a
								variety of general goods transportation needs.
							</p>
							<p className='text-gray-700 mb-8'>
								We take pride in our attention to detail, commitment to safety, and dedication to
								customer satisfaction. Whether you need one-time transport or ongoing services,
								we&apos;re here to meet your needs with professionalism and care.
							</p>
							<Link
								href='/about'
								className='inline-block bg-blue-700 text-white px-8 py-3 rounded-md font-bold hover:bg-blue-800 transition'
							>
								Learn More About Us
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className='bg-blue-800 text-white py-16'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
					<h2 className='text-3xl font-bold mb-6'>Ready to Get Started?</h2>
					<p className='text-xl mb-8 max-w-3xl mx-auto'>
						Contact us today for a free quote on your transportation needs. Our team is ready to
						provide you with reliable and professional service.
					</p>
					<div className='flex flex-col sm:flex-row gap-4 justify-center'>
						<Link
							href='/contact'
							className='bg-white text-blue-800 px-8 py-3 rounded-md font-bold hover:bg-blue-100 transition'
						>
							Get a Free Quote
						</Link>
						<a
							href='tel:+1234567890'
							className='border-2 border-white px-8 py-3 rounded-md font-bold hover:bg-blue-700 transition'
						>
							Call Now: (475) 225-5524
						</a>
					</div>
				</div>
			</section>

			{/* Footer */}
			{/* <footer className='bg-gray-900 text-white py-12'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='grid md:grid-cols-4 gap-8'>
						<div>
							<h3 className='text-xl font-bold mb-4'>Reis Transporting Services</h3>
							<p className='text-gray-400'>
								Professional, reliable transportation solutions for all your general goods needs.
							</p>
						</div>
						<div>
							<h4 className='text-lg font-semibold mb-4'>Quick Links</h4>
							<ul className='space-y-2'>
								<li>
									<Link href='/' className='text-gray-400 hover:text-white transition'>
										Home
									</Link>
								</li>
								<li>
									<Link href='/services' className='text-gray-400 hover:text-white transition'>
										Services
									</Link>
								</li>
								<li>
									<Link href='/about' className='text-gray-400 hover:text-white transition'>
										About Us
									</Link>
								</li>
								<li>
									<Link href='/contact' className='text-gray-400 hover:text-white transition'>
										Contact
									</Link>
								</li>
							</ul>
						</div>
						<div>
							<h4 className='text-lg font-semibold mb-4'>Contact Info</h4>
							<address className='not-italic text-gray-400 space-y-2'>
								<p>1234 Transport Way</p>
								<p>City, State 12345</p>
								<p>Phone: (123) 456-7890</p>
								<p>Email: info@reistransporting.com</p>
							</address>
						</div>
						<div>
							<h4 className='text-lg font-semibold mb-4'>Hours</h4>
							<div className='text-gray-400 space-y-2'>
								<p>Monday - Friday: 8:00 AM - 6:00 PM</p>
								<p>Saturday: 9:00 AM - 4:00 PM</p>
								<p>Sunday: Closed</p>
							</div>
						</div>
					</div>
					<div className='border-t border-gray-800 mt-12 pt-8 text-center text-gray-400'>
						<p>
							&copy; {new Date().getFullYear()} Reis Transporting Services. All rights reserved.
						</p>
					</div>
				</div>
			</footer> */}
		</div>
	);
}

