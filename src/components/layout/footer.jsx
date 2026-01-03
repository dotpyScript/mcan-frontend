import React from "react";
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaLinkedin, FaMailBulk, FaMapPin, FaPhone, FaTwitter, FaWhatsapp } from 'react-icons/fa'
import { MapPin, Phone, Mail } from 'lucide-react'


export default function Footer() {

   return (
      <footer className="bg-black text-white">
         <div className="mx-10 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {/* About section */}
               <div >
                  <Link to='/' className='flex items-center gap-3 mb-4'>
                     <img
                        src='/android-chrome-192x192.png'
                        alt='MCAN Logo'
                        className='h-12 w-12 object-contain'
                     />
                     <span className='text-2xl font-bold text-primary-500'>MCAN</span>
                  </Link>
                  <p className="mb-4 text-gray-400">Muslim Corpers Association of Nigeria - Empowering communities through faith and service.</p>

                  {/* Social media icons which will naigate to social media handles */}
                  <div className="flex space-x-4 items-center">
                     <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                        <FaFacebook size={24} />
                     </a>
                     <a href='#' className="text-gray-400 hover:text-primary-400 transition-colors">
                        <FaWhatsapp size={24} />
                     </a>
                     <a href='#' className="text-gray-400 hover:text-primary-400 transition-colors">
                        <FaTwitter size={24} />
                     </a>
                     <a href='#' className="text-gray-400 hover:text-primary-400 transition-colors">
                        <FaInstagram size={24} />
                     </a>
                     <a href='#' className="text-gray-400 hover:text-primary-400 transition-colors">
                        <FaLinkedin size={24} />
                     </a>
                  </div>
               </div>

               {/* This is a quick links thesame with the navbar  */}
               <div>
                  <h3 className="text-white font-semibold text-lg my-4">Quick Links</h3>
                  <ul className="space-y-4">
                     <li>
                        <Link to='/about' className=" text-gray-400 hover:text-primary-500 transition-colors">About Us</Link>
                     </li>
                     <li>
                        <Link to='/projects' className="text-gray-400 hover:text-primary-500 transition-colors">Our Projects</Link>
                     </li>
                     <li>
                        <Link to='/events' className="text-gray-400 hover:text-primary-500 transition-colors">Events</Link>
                     </li>
                     <li>
                        <Link to='/donation' className="text-gray-400 hover:text-primary-500 transition-colors">Donation</Link>
                     </li>
                  </ul>
               </div>

               {/* This list comprises of other service */}
               <div>
                  <h3 className="text-white font-semibold text-lg my-4">
                     Resources
                  </h3>
                  <ul className="space-y-4">
                     <li>
                        <Link to='/blog' className="text-gray-400 hover:text-primary-500 transition-colors">
                           Blog
                        </Link>
                     </li>
                     <li>
                        <Link to='/blog' className="text-gray-400 hover:text-primary-500 transition-colors">
                           FAQ
                        </Link>
                     </li>
                     <li>
                        <Link to='/blog' className="text-gray-400 hover:text-primary-500 transition-colors">
                           Privacy Policy
                        </Link>
                     </li>
                     <li>
                        <Link to='/blog' className="text-gray-400 hover:text-primary-500 transition-colors">
                           Terms of Service
                        </Link>
                     </li>
                  </ul>
               </div>
               <div>
                  <h3 className="text-white font-semibold text-lg my-4"> Contact Us</h3>
                  <ul className="space-y-4">
                     <li className="flex items-start space-x-2 text-gray-400">
                        <FaMapPin size={18} />
                        <span>123 NYSC Rivers, Nigeria</span>
                     </li>
                     <li className="flex items-start space-x-2 text-gray-400">
                        <FaPhone size={18} />
                        <span>+234 800 123 4567</span>
                     </li>
                     <li className="flex items-start space-x-2 text-gray-400">
                        <FaMailBulk size={18} />
                        <span>info@mcan.org.ng</span>
                     </li>

                  </ul>
               </div>

            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
               <p>&copy; {new Date().getFullYear()} Muslim Corpers Association of Nigeria (MCAN). All rights reserved.</p>
            </div>
         </div>

      </footer >
   )
}
