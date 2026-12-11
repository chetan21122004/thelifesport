"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ActivityNavImage } from "@/components/activity-nav-image"
import { ChevronDown, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { BATTING_LAB_NAV_IMAGE, PADEL_NAV_IMAGE } from "@/lib/activity-images"
import { motion, AnimatePresence } from "framer-motion"   
import { usePathname } from "next/navigation"

const activities = [
  {
    name: "Badminton",
    image: "/images/badminton_plyr2.jpg",
    description: "Book courts or explore kids coaching",
    features: ["BWF approved courts", "TLS certified coaches", "Online booking"],
    color: "from-orange-400 to-pink-600",
    href: "/activities/badminton"
  },
  {
    name: "Table Tennis", 
    image: "/images/ttcourt.jpg",
    description: "Book your table tennis session",
    features: ["Professional tables", "Beginners welcome"],
    color: "from-blue-400 to-indigo-600",
    href: "/activities/table-tennis"
  },
  {
    name: "Gymnastics",
    image: "/images/gymnastics1.jpg",
    description: "All levels welcome",
    features: ["Safe environment", "Certified trainers", "Modern equipment"],
    color: "from-green-400 to-teal-600",
    href: "/activities/gymnastics"
  },
  {
    name: "Dance",
    image: "/images/rythm_studio.jpg",
    description: "Dance, music & movement at Rhythm Studio",
    features: ["Multiple dance forms", "Professional choreographers", "Regular events"],
    color: "from-purple-400 to-pink-600",
    href: "/activities/dance"
  },
  {
    name: "The Batting Lab",
    image: BATTING_LAB_NAV_IMAGE,
    description: "Solo cricket practice net - Practice Without Partner",
    features: ["Bowling machine", "30 balls from ₹200", "Operator-assisted"],
    color: "from-red-400 to-rose-600",
    href: "/activities/batting-lab"
  },
  {
    name: "Padel Court",
    image: PADEL_NAV_IMAGE,
    description: "International-standard padel court in Baner",
    features: ["Glass-walled court", "Shock-absorbing turf", "Racket rental"],
    color: "from-cyan-400 to-blue-600",
    href: "/activities/padel"
  },
  {
    name: "Pickle Ball",
    image: "https://plus.unsplash.com/premium_photo-1709048991125-7d01a4666f79?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBpY2tsZWJhbGx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    description: "Fast-paced paddle sport",
    features: ["Professional courts", "Equipment provided", "All skill levels"],
    color: "from-emerald-400 to-green-600",
    href: "/activities/pickle-ball"
  },
  {
    name: "Kids' Badminton Coaching",
    image: "/images/badminton_plyr1.jpg",
    description: "Certified coaches on six indoor courts",
    features: ["Beginner to intermediate", "Trial sessions", "Baner"],
    color: "from-orange-400 to-amber-600",
    href: "/activities/badminton-coaching-for-kids"
  },
  {
    name: "Boxing",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    description: "Boxing fitness with Fittera Gym",
    features: ["National level trainers", "1-hour fitness sessions", "Professional coaching"],
    color: "from-red-500 to-orange-600",
    href: "/activities/boxing"
  },
]

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [activeActivity, setActiveActivity] = useState<string | null>("Badminton")
  const pathname = usePathname()

  const toggleDropdown = (dropdown: string) => {
    if (activeDropdown === dropdown) {
      setActiveDropdown(null)
      setActiveActivity(null)
    } else {
      setActiveDropdown(dropdown)
      if (dropdown === "activities") {
        setActiveActivity("Badminton")
      }
    }
  }

  // Handle scroll on mobile menu open
  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isMobileMenuOpen])

  // Handle initial hash navigation
  useEffect(() => {
    const handleHashScroll = () => {
      if (pathname === "/" && window.location.hash) {
        const id = window.location.hash.replace("#", "")
        const element = document.getElementById(id)
        if (element) {
          setTimeout(() => {
            const yOffset = -80 // Navbar height offset
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
            window.scrollTo({ top: y, behavior: "smooth" })
          }, 100)
        }
      }
    }

    handleHashScroll()
    window.addEventListener('hashchange', handleHashScroll)
    return () => window.removeEventListener('hashchange', handleHashScroll)
  }, [pathname])

  const handleNavigation = (item: any) => {
    if (item.isSection) {
      if (pathname === "/") {
        // If we're on the homepage, scroll to section
        const element = document.getElementById(item.sectionId)
        if (element) {
          const yOffset = -80 // Navbar height offset
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
          window.scrollTo({ top: y, behavior: "smooth" })
        }
      } else {
        // If we're on a different page, navigate to homepage with hash
        window.location.href = "/#" + item.sectionId
      }
    }
    setIsMobileMenuOpen(false)
  }

  const navItems = [
    {
      name: "HOME",
      href: "/",
      isSection: false
    },
    {
      name: "ABOUT US",
      href: "/#about",
      isSection: true,
      sectionId: "about"
    },
    {
      name: "ACTIVITIES",
      href: "#",
      hasDropdown: true,
      dropdown: "activities",
      isSection: false
    },
    {
      name: "CORPORATE EVENTS",
      href: "/corporate-events#corp-wellness",
      isSection: true,
      sectionId: "corporate-events"
    },
    {
      name: "RHYTHM STUDIO",
      href: "/rent-a-studio",
      isSection: false
    },
    {
      name: "TESTIMONIALS",
      href: "/#testimonials",
      isSection: true,
      sectionId: "testimonials"
    },
    {
      name: "MEDIA",
      href: "/media",
      isSection: false
    },
    {
      name: "CONTACT",
      href: "/contact",
      isSection: false
    },
    {
      name: "BOOK MY COURT",
      href: "https://booking.thelifesports.in/bookings",
      isSection: false
    },
  ]

  return (
    <>
      {/* Main Navigation */}
      <header className="sticky top-0 z-50 w-full transition-all duration-300 bg-[#f39318]">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/lifelogo.jpg"
                alt="The Life Sports Logo"
                width={140}
                height={60}
                className="h-12 w-auto transition-transform duration-300 hover:scale-105"
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    onMouseEnter={() => setActiveDropdown(item.dropdown)}
                    onMouseLeave={() => {
                      setActiveDropdown(null)
                      setActiveActivity(null)
                    }}
                  >
                    <button
                      className="flex items-center text-sm font-medium text-white hover:text-yellow-200 transition-colors"
                      onClick={() => toggleDropdown(item.dropdown!)}
                    >
                      {item.name}
                      <motion.div
                        animate={{ rotate: activeDropdown === item.dropdown ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="ml-1 h-4 w-4" />
                      </motion.div>
                    </button>

                    {/* Activities Mega Menu with AnimatePresence */}
                    <AnimatePresence>
                      {item.dropdown === "activities" && activeDropdown === item.dropdown && (
                        <motion.div
                          key="activities-dropdown"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute  top-full w-[800px] max-w-[90vw] bg-white/95 backdrop-blur-sm text-gray-800 shadow-2xl rounded-2xl overflow-hidden z-50"
                        >
                          <div className="flex h-[550px]">
                            {/* Left sidebar navigation */}
                            <div className="w-1/4 bg-gray-100/80 pt-6 space-y-1">
                              {activities.map((activity) => (
                                <Link
                                  href={activity.href}
                                  key={`nav-${activity.name}`}
                                  className={cn(
                                    "w-full text-left px-6 py-3 relative transition-all block",
                                    activeActivity === activity.name
                                      ? "text-white font-medium"
                                      : "text-gray-700 hover:bg-gray-200/80"
                                  )}
                                  onMouseEnter={() => setActiveActivity(activity.name)}
                                  onClick={() => {
                                    setActiveDropdown(null)
                                    setActiveActivity(null)
                                  }}
                                >
                                  {activeActivity === activity.name && (
                                    <motion.div
                                      layoutId="activeActivityBackground"
                                      className={`absolute inset-0 bg-gradient-to-r ${activity.color}`}
                                      transition={{ type: "spring", duration: 0.5 }}
                                    />
                                  )}
                                  <span className="relative z-10">{activity.name}</span>
                                </Link>
                              ))}
                            </div>

                            {/* Right content area */}
                            <div className="w-3/4 p-8 relative">
                              <AnimatePresence mode="wait">
                                {activities.map((activity) => (
                                  activeActivity === activity.name && (
                                    <motion.div
                                      key={`content-${activity.name}`}
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      exit={{ opacity: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className="h-full"
                                    >
                                      <div className="flex h-full">
                                        {/* Activity details */}
                                        <div className="w-1/2 pr-6 flex flex-col justify-between">
                                          <div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{activity.name}</h3>
                                            <p className="text-gray-600 mb-6">{activity.description}</p>

                                            <h4 className="font-medium text-gray-800 mb-3">Key Features</h4>
                                            <div className="space-y-3">
                                              {activity.features.map((feature, index) => (
                                                <motion.div
                                                  key={index}
                                                  initial={{ opacity: 0, x: -10 }}
                                                  animate={{ opacity: 1, x: 0 }}
                                                  transition={{ delay: index * 0.1 }}
                                                  className="flex items-center gap-3"
                                                >
                                                  <div className={`h-8 w-8 rounded-full flex items-center justify-center bg-gradient-to-r ${activity.color}`}>
                                                    <svg className="h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                      <polyline points="20 6 9 17 4 12"></polyline>
                                                    </svg>
                                                  </div>
                                                  <span className="text-gray-700">{feature}</span>
                                                </motion.div>
                                              ))}
                                            </div>
                                          </div>

                                          <Link
                                            href={activity.href}
                                            className={`mt-6 inline-flex items-center font-medium bg-gradient-to-r ${activity.color} text-white px-6 py-3 rounded-lg transition-transform hover:scale-105 self-start`}
                                            onClick={() => {
                                              setActiveDropdown(null)
                                              setActiveActivity(null)
                                            }}
                                          >
                                            Explore {activity.name}
                                            <svg className="ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                              <path d="M5 12h14"></path>
                                              <path d="M12 5l7 7-7 7"></path>
                                            </svg>
                                          </Link>
                                        </div>

                                        {/* Activity image */}
                                        <div className="w-1/2 relative">
                                          <div className="absolute inset-0 overflow-hidden rounded-xl">
                                            <motion.div
                                              initial={{ scale: 1 }}
                                              animate={{ scale: 1.05 }}
                                              transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
                                              className="h-full w-full"
                                            >
                                              <ActivityNavImage
                                                src={activity.image}
                                                alt={activity.name}
                                              />
                                            </motion.div>
                                            <div className={`absolute inset-0 opacity-30 bg-gradient-to-tr ${activity.color}`}></div>
                                          </div>
                                        </div>
                                      </div>
                                    </motion.div>
                                  )
                                ))}
                              </AnimatePresence>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {item.isSection ? (
                      <button
                        onClick={() => handleNavigation(item)}
                        className="text-sm font-medium text-white hover:text-yellow-200 transition-colors relative group"
                      >
                        {item.name}
                        <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-white transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm font-medium text-white hover:text-yellow-200 transition-colors relative group"
                      >
                        {item.name}
                        <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-white transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                      </Link>
                    )}
                  </motion.div>
                )}
              </div>
            ))}
          </nav>

          <Link
            href="https://booking.thelifesports.in/bookings"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#f39318] shadow-md transition hover:bg-gray-100"
          >
            Book Now
          </Link>

          <button
            className="lg:hidden text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation with AnimatePresence */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              />

              {/* Drawer */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="fixed right-0 top-0 bottom-0 w-[300px] bg-white shadow-2xl z-50 lg:hidden overflow-y-auto"
              >
                {/* Header */}
                <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-100 p-4 flex items-center justify-between">
                  <Image
                    src="/images/lifelogo.jpg"
                    alt="The Life Sports Logo"
                    width={100}
                    height={40}
                    className="h-8 w-auto"
                  />
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-600" />
                  </button>
                </div>

                {/* Navigation Items */}
                <div className="p-4 space-y-2">
                  {navItems.map((item) => (
                    <div key={item.name} className="group">
                      {item.hasDropdown ? (
                        <>
                          <button
                            className="flex items-center w-full p-3 rounded-lg text-gray-700 hover:bg-orange-50 hover:text-[#f39318] transition-all"
                            onClick={() => toggleDropdown(item.dropdown!)}
                          >
                            <span className="font-medium">{item.name}</span>
                            <motion.div
                              animate={{ rotate: activeDropdown === item.dropdown ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="ml-auto"
                            >
                              <ChevronDown className="h-4 w-4" />
                            </motion.div>
                          </button>
                          <AnimatePresence>
                            {activeDropdown === item.dropdown && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden mt-1"
                              >
                                {item.dropdown === "activities" && activities.map((activity) => (
                                  <Link
                                    key={activity.name}
                                    href={activity.href}
                                    className="flex items-center gap-3 p-3 ml-2 rounded-lg hover:bg-orange-50 transition-all group"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                  >
                                    <div className="relative h-10 w-10 rounded-lg overflow-hidden ring-1 ring-black/5 group-hover:ring-orange-400/50 transition-all">
                                      <ActivityNavImage
                                        src={activity.image}
                                        alt={activity.name}
                                      />
                                      <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${activity.color} group-hover:opacity-30 transition-opacity`} />
                                    </div>
                                    <div>
                                      <div className="font-medium text-gray-900 group-hover:text-[#f39318] transition-colors">{activity.name}</div>
                                      <div className="text-xs text-gray-500">{activity.description}</div>
                                    </div>
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        item.isSection ? (
                          <button
                            onClick={() => handleNavigation(item)}
                            className="flex items-center w-full p-3 rounded-lg text-gray-700 hover:bg-orange-50 hover:text-[#f39318] transition-all font-medium"
                          >
                            {item.name}
                          </button>
                        ) : (
                          <Link
                            href={item.href}
                            className="flex items-center w-full p-3 rounded-lg text-gray-700 hover:bg-orange-50 hover:text-[#f39318] transition-all font-medium"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.name}
                          </Link>
                        )
                      )}
                    </div>
                  ))}
                  <Link
                    href="https://booking.thelifesports.in/bookings"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center rounded-lg bg-gradient-to-r from-[#f39318] to-[#FF5500] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-[#e8840f] hover:to-[#e54d00]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Book Now
                  </Link>
                </div>


              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  )
} 