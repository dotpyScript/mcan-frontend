import { Link } from 'react-router-dom'
import Button from '../ui/Button'

export default function Header() {
    return (
        <header className="bg-white shadow-sm w-full">
            <div className="px-10">
                <div className="flex justify-between items-center h-16">
                    <Link to='/' className='flex items-center gap-3'>
                        <img
                            src='/android-chrome-192x192.png'
                            alt='MCAN Logo'
                            className='h-12 w-12 object-contain'
                        />
                        <span className='text-2xl font-bold text-primary-500'>MCAN</span>
                    </Link>
                    <nav className="hidden md:flex space-x-8">
                        <Link to="/" className="text-neutral-700 hover:text-primary-500 transition-colors">
                            Home
                        </Link>
                        <Link to="/about" className="text-neutral-700 hover:text-primary-500 transition-colors">
                            About
                        </Link>
                        <Link to="/projects" className="text-neutral-700 hover:text-primary-500 transition-colors">
                            Projects
                        </Link>
                        <Link to="/events" className="text-neutral-700 hover:text-primary-500 transition-colors">
                            Events
                        </Link>
                        <Link to="/contact" className="text-neutral-700 hover:text-primary-500 transition-colors">
                            Contact
                        </Link>
                    </nav>

                    {/* CTA Button */}
                    <Link to="/donate">
                        <Button variant="primary">Donate Now</Button>
                    </Link>

                </div>
            </div>
        </header>
    )
}