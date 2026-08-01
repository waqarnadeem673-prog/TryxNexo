'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    type: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setIsSubmitting(true)

    try {
      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: '1bda7739-eccd-43ce-8d43-2b536208b415',

            name: formData.name,
            email: formData.email,
            type: formData.type,
            message: formData.message,

            subject: 'New TryxNexo Contact Form Message',
          }),
        }
      )

      const result = await response.json()

      if (result.success) {
        setIsSubmitted(true)

        setFormData({
          name: '',
          email: '',
          message: '',
          type: '',
        })
      } else {
        alert('Message failed to send. Please try again.')
      }

    } catch (error) {
      console.error(error)
      alert('Something went wrong. Please try again.')
    }

    setIsSubmitting(false)
  }


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }


  return (
    <section className="py-20 relative" id="contact">

      <div className="container mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >

          <h2 className="text-5xl lg:text-7xl font-bold text-center mb-4">
            JOIN THE SQUAD
          </h2>

          <p className="text-xl text-gray-300 text-center mb-12">
            Want to collaborate or have questions? Let's talk gaming!
          </p>


          <AnimatePresence mode="wait">

            {isSubmitted ? (

              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >

                <div className="text-6xl mb-4">
                  ✨
                </div>

                <h3 className="text-3xl font-bold mb-4">
                  MESSAGE SENT
                </h3>

                <p className="text-gray-300">
                  Thanks for reaching out! I'll get back to you soon.
                </p>

              </motion.div>

            ) : (

              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-3xl p-8 lg:p-12"
              >


                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">


                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full bg-transparent border-b-2 border-gray-600 pb-2 outline-none focus:border-electric-400"
                  />


                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Your Email"
                    className="w-full bg-transparent border-b-2 border-gray-600 pb-2 outline-none focus:border-electric-400"
                  />


                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="lg:col-span-2 w-full bg-transparent border-b-2 border-gray-600 pb-2 outline-none focus:border-electric-400"
                  >

                    <option value="">
                      What's this about?
                    </option>

                    <option value="collab">
                      Collaboration
                    </option>

                    <option value="question">
                      Question
                    </option>

                    <option value="support">
                      Support
                    </option>

                    <option value="other">
                      Other
                    </option>

                  </select>



                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Your Message"
                    className="lg:col-span-2 w-full bg-transparent border-b-2 border-gray-600 pb-2 outline-none resize-none focus:border-electric-400"
                  />


                </div>


                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-electric-400 to-neon-purple py-4 rounded-lg font-semibold text-lg disabled:opacity-50"
                >

                  {isSubmitting
                    ? 'SENDING...'
                    : 'SEND MESSAGE'
                  }

                </motion.button>


              </motion.form>

            )}

          </AnimatePresence>


        </motion.div>

      </div>

    </section>
  )
}