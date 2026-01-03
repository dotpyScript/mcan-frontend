import { useState } from 'react'
import Button from './components/ui/Button'
import Input from './components/ui/Input'
import { Heart, DollarSign, Users, Calendar } from 'lucide-react'
import Card from './components/ui/Card'
import Header from './components/layout/Header'
import Footer from './components/layout/footer'

function App() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {

    e.preventDefault();
    alert(`Name: ${name}, Email: ${email}`)
  }


  return (
    <>
      <Header />
      <div className="min-h-screen bg-neutral-50">
        {/* Hero Section */}
        <section className="bg-neutral-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">
              MCAN Donation Platform
            </h1>
            <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
              Supporting Muslim Corps Members Across Nigeria
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                <DollarSign className="inline-block mr-2" size={20} />
                Donate Now
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-neutral-900">
                Learn More
              </Button>
            </div>
          </div>
        </section>

        <section>
          <div className=' flex bg-gray-50 p-4 justify-center items-center'>
            <div className='max-w-md w-full bg-white p-8 rounded-lg shadow-lg'>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Test form
              </h1>
              <form onSubmit={handleSubmit}>
                <Input
                  label='Full Name'
                  name='name'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder='Enter your name'
                  required
                />

                <Input
                  label='Email Address'
                  type='email'
                  name='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Enter your email'
                  required
                />

                <Button type='submit' variant='primary' size='md' fullWidth>
                  Submit
                </Button>
              </form>
            </div>
          </div>

        </section>

        {/* Button Showcase Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">
              Button Variants
            </h2>

            <div className="space-y-8">
              {/* Primary Buttons */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-700 mb-4">Primary Buttons (Green)</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary" size="sm">Small Button</Button>
                  <Button variant="primary" size="md">Medium Button</Button>
                  <Button variant="primary" size="lg">Large Button</Button>
                  <Button variant="primary" size="md" disabled>Disabled</Button>
                </div>
              </div>

              {/* Secondary Buttons */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-700 mb-4">Secondary Buttons (Black)</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="secondary" size="sm">Small Button</Button>
                  <Button variant="secondary" size="md">Medium Button</Button>
                  <Button variant="secondary" size="lg">Large Button</Button>
                </div>
              </div>

              {/* Outline Buttons */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-700 mb-4">Outline Buttons</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="outline" size="sm">Small Button</Button>
                  <Button variant="outline" size="md">Medium Button</Button>
                  <Button variant="outline" size="lg">Large Button</Button>
                </div>
              </div>

              {/* Ghost Buttons */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-700 mb-4">Ghost Buttons</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="ghost" size="sm">Small Button</Button>
                  <Button variant="ghost" size="md">Medium Button</Button>
                  <Button variant="ghost" size="lg">Large Button</Button>
                </div>
              </div>

              {/* Buttons with Icons */}
              <div>
                <h3 className="text-lg font-semibold text-neutral-700 mb-4">Buttons with Icons</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">
                    <Heart className="inline-block mr-2" size={18} />
                    Donate
                  </Button>
                  <Button variant="secondary">
                    <Users className="inline-block mr-2" size={18} />
                    Join Us
                  </Button>
                  <Button variant="outline">
                    <Calendar className="inline-block mr-2" size={18} />
                    Events
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='py-16'>

          <Card className='border border-primary rounded w-1/5'>
            <div>
              <h3 className='text-2xl font-bold'>
                Project title
              </h3>
              <div className='text-slate-800 font-normal'>
                Construction of Masjid and ludge for corpers association of nigeria
              </div>
            </div>
          </Card>
        </section>

        {/* Color Palette Preview */}
        <section className="py-16 bg-neutral-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">
              Color Palette
            </h2>

            {/* Primary Colors */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-neutral-700 mb-4">Primary - Green</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2">
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-50 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">50</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-100 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">100</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-200 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">200</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-300 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">300</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-400 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">400</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-500 border border-neutral-200"></div>
                  <p className="text-xs mt-1 font-bold text-neutral-900">500 ⭐</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-600 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">600</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-700 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">700</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-800 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">800</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-primary-900 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">900</p>
                </div>
              </div>
            </div>

            {/* Neutral Colors */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-neutral-700 mb-4">Neutral - Gray Scale</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2">
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-50 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">50</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-100 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">100</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-200 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">200</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-300 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">300</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-400 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">400</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-500 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">500</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-600 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">600</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-700 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">700</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-800 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">800</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-neutral-900 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">900</p>
                </div>
              </div>
            </div>

            {/* Slate Colors */}
            <div>
              <h3 className="text-lg font-semibold text-neutral-700 mb-4">Slate - Professional Gray</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2">
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-50 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">50</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-100 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">100</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-200 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">200</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-300 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">300</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-400 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-neutral-600">400</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-500 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">500</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-600 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">600</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-700 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">700</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-800 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">800</p>
                </div>
                <div className="text-center">
                  <div className="h-16 rounded bg-slate-900 border border-neutral-200"></div>
                  <p className="text-xs mt-1 text-white">900</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
        {/* Footer */}
        <footer className="bg-slate-900 text-white py-8">
          <div className="container mx-auto px-4 flex ">
            <p className="text-neutral-300">
              MCAN - Muslim Corpers Association of Nigeria
            </p>
            <p className="text-sm text-neutral-400 mt-2">
              All rights Researved
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
