import Link from 'next/link';

export default function Footer() {
	return (
		<footer className='bg-gray-800 text-white py-12'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
					<div>
						<h3 className='text-xl font-bold mb-4'>Reis Transporting</h3>
						<p className='text-gray-300'>
							Professional transportation services you can trust. Safe, reliable, and efficient
							hauling solutions.
						</p>
					</div>
					<div>
						<h4 className='text-lg font-semibold mb-4'>Quick Links</h4>
						<ul className='space-y-2'>
							<li>
								<Link href='/' className='text-gray-300 hover:text-white'>
									Home
								</Link>
							</li>
							<li>
								<Link href='/services' className='text-gray-300 hover:text-white'>
									Services
								</Link>
							</li>
							<li>
								<Link href='/about' className='text-gray-300 hover:text-white'>
									About Us
								</Link>
							</li>
							<li>
								<Link href='/contact' className='text-gray-300 hover:text-white'>
									Contact
								</Link>
							</li>
						</ul>
					</div>
					<div>
						<h4 className='text-lg font-semibold mb-4'>Contact Info</h4>
						<address className='not-italic text-gray-300 space-y-2'>
							<p>4 Meadowbrook</p>
							<p>Shelton, Connecticut 06484</p>
							<p>Phone: (475) 225-5524</p>
							<p>Email: Reis.joe88@gmail.com</p>
						</address>
					</div>
					<div>
						<h4 className='text-lg font-semibold mb-4'>Business Hours</h4>
						<ul className='space-y-1 text-gray-300'>
							<li>Mon-sun: 6:00 AM - 8:00 PM</li>
						</ul>
					</div>
				</div>
				<div className='border-t border-gray-700 mt-8 pt-8 text-center text-gray-400'>
					<p>&copy; 2020 Reis Transporting Services. All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
}

