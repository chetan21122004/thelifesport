"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CorporateWellnessProgram } from "@/components/corporate-wellness-program"
import { EventPackagesSection } from "@/components/event-packages-section"
import { CorporateGallerySection } from "@/components/corporate-gallery-section"
import { ClientLogosSection } from "@/components/client-logos-section"

export default function CorporateEventsPage() {
  return (
    <div className="min-h-screen bg-white">
      <CorporateWellnessProgram />

      <section
        id="corporate-tournaments"
        className="py-12 px-4 border-t border-gray-200 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="container mx-auto max-w-4xl text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Corporate Events &amp; Team Building
          </h2>
          <p className="text-gray-600 mt-3 text-lg">
            Host tournaments, offsites, and custom sports days at our Baner facility.{" "}
            <Link href="/contact" className="text-[#FF5500] font-medium underline">
              Get a custom quote
            </Link>
          </p>
        </div>
      </section>

      <EventPackagesSection />
      <CorporateGallerySection />
      <ClientLogosSection />

      <section className="py-20 md:py-24 bg-gradient-to-r from-[#f39318] to-[#FF5500]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Plan Your Corporate Event?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Contact us today to discuss your requirements and get a customized quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <button className="bg-white text-[#f39318] font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors text-lg">
                  Get a Quote
                </button>
              </a>
              <a href="tel:+919767755977">
                <button className="border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors text-lg">
                  Call Now
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}