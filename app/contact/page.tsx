'use client';

import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Contact() {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		message: '',
		service: 'general',
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitStatus(null);

		try {
			// In a real application, you would send this data to your backend
			console.log('Form submitted:', formData);

			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			setSubmitStatus('success');
			setFormData({
				name: '',
				email: '',
				phone: '',
				message: '',
				service: 'general',
			});
		} catch (error) {
			console.error('Error submitting form:', error);
			setSubmitStatus('error');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className='min-h-screen bg-gray-50'>
			<Head>
				<title>Contact Us | Reis Transporting Services</title>
				<meta
					name='description'
					content='Get in touch with Reis Transporting Services for all your transportation needs. Request a quote or ask us any questions.'
				/>
			</Head>

			{/* Hero Section */}
			<div className='bg-blue-700 text-white py-20'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
					<h1 className='text-4xl md:text-5xl font-bold mb-4'>Contact Us</h1>
					<p className='text-xl'>
						Get in touch for a free quote or to learn more about our services
					</p>
				</div>
			</div>

			{/* Main Content */}
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
				<div className='grid md:grid-cols-2 gap-12'>
					{/* Contact Form */}
					<div className='bg-white p-8 rounded-lg shadow-md'>
						<h2 className='text-2xl font-bold text-gray-900 mb-6'>Send Us a Message</h2>

						{submitStatus === 'success' ? (
							<div className='bg-green-50 border-l-4 border-green-500 p-4 mb-6'>
								<div className='flex'>
									<div className='flex-shrink-0'>
										<svg
											className='h-5 w-5 text-green-500'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
											xmlns='http://www.w3.org/2000/svg'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M5 13l4 4L19 7'
											/>
										</svg>
									</div>
									<div className='ml-3'>
										<p className='text-sm text-green-700'>
											Thank you for your message! We&apos;ll get back to you as soon as possible.
										</p>
									</div>
								</div>
							</div>
						) : submitStatus === 'error' ? (
							<div className='bg-red-50 border-l-4 border-red-500 p-4 mb-6'>
								<div className='flex'>
									<div className='flex-shrink-0'>
										<svg
											className='h-5 w-5 text-red-500'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
											xmlns='http://www.w3.org/2000/svg'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
											/>
										</svg>
									</div>
									<div className='ml-3'>
										<p className='text-sm text-red-700'>
											There was an error submitting your message. Please try again or contact us
											directly.
										</p>
									</div>
								</div>
							</div>
						) : null}

						<form onSubmit={handleSubmit} className='space-y-6'>
							<div>
								<label htmlFor='name' className='block text-sm font-medium text-gray-600 mb-1'>
									Full Name <span className='text-red-500'>*</span>
								</label>
								<input
									type='text'
									id='name'
									name='name'
									required
									value={formData.name}
									onChange={handleChange}
									className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
									placeholder='John Doe'
								/>
							</div>

							<div>
								<label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>
									Email Address <span className='text-red-500'>*</span>
								</label>
								<input
									type='email'
									id='email'
									name='email'
									required
									value={formData.email}
									onChange={handleChange}
									className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
									placeholder='john@example.com'
								/>
							</div>

							<div>
								<label htmlFor='phone' className='block text-sm font-medium text-gray-700 mb-1'>
									Phone Number
								</label>
								<input
									type='tel'
									id='phone'
									name='phone'
									value={formData.phone}
									onChange={handleChange}
									className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
									placeholder='(123) 456-7890'
								/>
							</div>

							<div>
								<label htmlFor='service' className='block text-sm font-medium text-gray-700 mb-1'>
									Service Needed
								</label>
								<select
									id='service'
									name='service'
									value={formData.service}
									onChange={handleChange}
									className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
								>
									<option value='general'>General Inquiry</option>
									<option value='freight'>Freight Transport</option>
									<option value='equipment'>Equipment Hauling</option>
									<option value='other'>Other Services</option>
								</select>
							</div>

							<div>
								<label htmlFor='message' className='block text-sm font-medium text-gray-700 mb-1'>
									Message <span className='text-red-500'>*</span>
								</label>
								<textarea
									id='message'
									name='message'
									rows={4}
									required
									value={formData.message}
									onChange={handleChange}
									className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
									placeholder='Tell us about your transportation needs...'
								></textarea>
							</div>

							<div>
								<button
									type='submit'
									disabled={isSubmitting}
									className='w-full bg-blue-700 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed'
								>
									{isSubmitting ? 'Sending...' : 'Send Message'}
								</button>
							</div>

							<p className='text-xs text-gray-500'>
								We will get back to you within 24-48 hours. For immediate assistance, please call us
								at (123) 456-7890.
							</p>
						</form>
					</div>

					{/* Contact Information */}
					<div>
						<div className='bg-white p-8 rounded-lg shadow-md mb-8'>
							<h2 className='text-2xl font-bold text-gray-900 mb-6'>Contact Information</h2>

							<div className='space-y-6'>
								<div className='flex items-start'>
									<div className='flex-shrink-0 bg-blue-100 p-3 rounded-full'>
										<svg
											className='h-6 w-6 text-blue-600'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
											xmlns='http://www.w3.org/2000/svg'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
											/>
										</svg>
									</div>
									<div className='ml-4'>
										<h3 className='text-lg font-medium text-gray-900'>Phone</h3>
										<p className='mt-1 text-gray-600'>(123) 456-7890</p>
										<p className='text-sm text-gray-500'>Monday - Friday, 8:00 AM - 6:00 PM</p>
									</div>
								</div>

								<div className='flex items-start'>
									<div className='flex-shrink-0 bg-blue-100 p-3 rounded-full'>
										<svg
											className='h-6 w-6 text-blue-600'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
											xmlns='http://www.w3.org/2000/svg'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
											/>
										</svg>
									</div>
									<div className='ml-4'>
										<h3 className='text-lg font-medium text-gray-900'>Email</h3>
										<p className='mt-1 text-gray-600'>info@reistransporting.cqazom</p>
										<p className='text-sm text-gray-500'>We will respond within 24-48 hours</p>
									</div>
								</div>

								<div className='flex items-start'>
									<div className='flex-shrink-0 bg-blue-100 p-3 rounded-full'>
										<svg
											className='h-6 w-6 text-blue-600'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
											xmlns='http://www.w3.org/2000/svg'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
											/>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
											/>
										</svg>
									</div>
									<div className='ml-4'>
										<h3 className='text-lg font-medium text-gray-900'>Location</h3>
										<p className='mt-1 text-gray-600'>1234 Transport Way</p>
										<p className='text-gray-600'>City, State 12345</p>
										<p className='text-sm text-gray-500 mt-1'>Serving the local area and beyond</p>
									</div>
								</div>
							</div>
						</div>

						<div className='bg-blue-50 p-6 rounded-lg'>
							<h3 className='text-lg font-medium text-gray-900 mb-4'>Business Hours</h3>
							<ul className='space-y-2'>
								<li className='flex justify-between'>
									<span className='text-black'>Monday - sunday</span>
									<span className='font-medium text-black'>6:00 AM - 8:00 PM</span>
								</li>
								{/* <li className='flex justify-between'>
									<span className='text-gray-600'>Saturday</span>
									<span className='font-medium'>9:00 AM - 4:00 PM</span>
								</li>
								<li className='flex justify-between'>
									<span className='text-gray-600'>Sunday</span>
									<span className='font-medium'>Closed</span>
								</li> */}
							</ul>
							<div className='mt-6'>
								<Link
									href='/services'
									className='inline-flex items-center text-blue-700 hover:text-blue-900 font-medium'
								>
									View our services
									<svg
										className='ml-1 h-5 w-5'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
										xmlns='http://www.w3.org/2000/svg'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M9 5l7 7-7 7'
										/>
									</svg>
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

