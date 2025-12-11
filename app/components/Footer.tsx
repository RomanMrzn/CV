import React from 'react'
import Container from '../utils/Container'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'

const Footer = () => {
    return (
        <div className="bg-blue-900 text-white py-8">
            <Container>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {/* About Column */}
                    <div className="sm:col-span-2 space-y-4">
                        <h2 className="text-2xl font-bold">About Us</h2>
                        <p className="text-gray-300 text-sm">
                            We are a passionate team of developers building modern and responsive web applications.
                            Our team members include <strong>Roman, Bimehs, Ujwal, and Sadhan</strong>, based in <strong>Kathmandu, Nepal</strong>.
                            We focus on creating high-quality, user-friendly solutions.
                        </p>
                    </div>

                    {/* Contact Column */}
                    <div className="space-y-3">
                        <h2 className="text-xl font-semibold mb-2">Contact</h2>
                        <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center gap-2">
                                <FaMapMarkerAlt /> Kathmandu, Nepal
                            </li>
                            <li className="flex items-center gap-2">
                                <FaPhoneAlt /> +977 9812345678
                            </li>
                            <li className="flex items-center gap-2">
                                <FaPhoneAlt /> +977 9712345678
                            </li>
                            <li className="flex items-center gap-2">
                                <FaEnvelope /> team@example.com
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links Column */}
                    <div className="space-y-3">
                        <h2 className="text-xl font-semibold mb-2">Quick Links</h2>
                        <ul className="space-y-2 text-gray-300">
                            <li>
                                <a href="#" className="hover:text-red-500 transition-colors">Home</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-red-500 transition-colors">Resume Builder</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-red-500 transition-colors">Templates</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-red-500 transition-colors">Contact</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="mt-8 border-t border-gray-500 pt-4 text-gray-200 text-sm text-center">
                    © 2025 Roman, Bimehs, Ujwal & Sadhan. All rights reserved.
                </div>
            </Container>
        </div>
    )
}

export default Footer
