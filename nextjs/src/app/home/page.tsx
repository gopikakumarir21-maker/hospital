// "use client";

// import Image from "next/image";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function HospitalLanding() {
//   const [open, setOpen] = useState(false);
//   const [index, setIndex] = useState(0);
//   const [selectedPost, setSelectedPost] = useState(null);

//   const logo = "/logo.png";

//   // ===== HERO SLIDES =====
//   const slides = [
//     {
//       img: "/home1.jpg",
//       quote: "Healing with compassion, powered by innovation.",
//     },
//     {
//       img: "/home2.jpg",
//       quote: "Your health, our priority — every heartbeat matters.",
//     },
//     {
//       img: "/home3.jpeg",
//       quote: "Trusted care for a healthier, happier tomorrow.",
//     },
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setIndex((prev) => (prev + 1) % slides.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [slides.length]);

//   // ===== SOCIAL POSTS =====
//   const posts = [
//     {
//       id: 1,
//       title: "Spot it early: Why breast cancer awareness must go beyond October",
//       time: "1 hour ago",
//       img: "/social1.jpg",
//       desc:
//         "Breast cancer awareness should continue all year round. Early detection saves lives — stay informed and schedule regular checkups.",
//     },
//     {
//       id: 2,
//       title: "World Polio Day 2025: A small drop, a giant step for humanity",
//       time: "23 hours ago",
//       img: "/social2.jpg",
//       desc:
//         "Together, let's ensure no child is left unprotected. Join us in supporting vaccination drives around the country.",
//     },
//     {
//       id: 3,
//       title: "Stand UPPP – Unite, Prevent, Protect, Promote",
//       time: "1 day ago",
//       img: "/social3.jpg",
//       desc:
//         "International Infection Prevention Week 2025 reminds us that simple hygiene habits can save millions of lives every year.",
//     },
//     {
//       id: 4,
//       title: "Children’s Health Awareness Week",
//       time: "2 days ago",
//       img: "/social4.jpg",
//       desc:
//         "Building a healthy future begins with our children. Let's ensure proper nutrition, care, and vaccinations for all.",
//     },
//   ];

//   return (
//     <div className="font-sans text-gray-800">

//       {/* ===== NAVBAR ===== */}
//       <header className="w-full bg-white shadow-sm border-b border-gray-200">
//         <div className="flex justify-between items-center px-6 md:px-12 py-2 text-sm text-gray-600">
//           <div className="flex items-center space-x-3">
//             <span className="flex items-center space-x-1">
//               <span className="text-blue-700">📞</span>
//               <span>8088080809</span>
//             </span>
//             <a href="#" className="hover:text-blue-700 transition">About Us</a>
//             <a href="#" className="hover:text-blue-700 transition">Career</a>
//             <span className="flex items-center space-x-1 text-red-600 font-medium">
//               <span>🚨</span>
//               <span>Emergency: 0512-3526900 (Kanpur)</span>
//             </span>
//           </div>

//           <div className="hidden md:flex items-center border border-gray-300 rounded-full px-3 py-1 text-gray-500">
//             <span className="text-lg">🔍</span>
//             <input
//               type="text"
//               placeholder="Search"
//               className="ml-2 w-32 md:w-52 bg-transparent focus:outline-none text-sm"
//             />
//           </div>
//         </div>

//         <div className="flex justify-between items-center px-6 md:px-12 py-3">
//           <div className="flex items-center space-x-2">
//             <Image src={logo} alt="Max Hospital" width={55} height={45} />
//             <div className="flex flex-col leading-tight">
//               <span className="text-2xl font-bold text-blue-700">MAX</span>
//               <span className="text-gray-500 text-sm tracking-widest">HEALTH</span>
//             </div>
//           </div>

//           <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
//             <a href="#" className="hover:text-blue-700 transition">Home</a>
//             <a href="#" className="hover:text-blue-700 transition">Departments</a>
//             <a href="#" className="hover:text-blue-700 transition">Doctors</a>
//             <a href="#" className="hover:text-blue-700 transition">Health Library</a>
//             <a href="#" className="hover:text-blue-700 transition">Patients</a>
//             <a href="#" className="hover:text-blue-700 transition">Contact Us</a>
//           </nav>

//           <div className="hidden md:flex items-center space-x-3">
//             <button className=" text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-blue-500 transition">
//               <a href="/register">Register</a>
//             </button>
//             <button className=" text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-blue-500 transition">
//               <a href="/login">Login</a>
//             </button>
//           </div>

//           <button
//             className="md:hidden text-2xl focus:outline-none"
//             onClick={() => setOpen(!open)}
//           >
//             {open ? "✕" : "☰"}
//           </button>
//         </div>
//       </header>

//       {/* ===== HERO ===== */}
//       <section className="relative w-full h-screen overflow-hidden mt-0">
//         <AnimatePresence>
//           <motion.div
//             key={index}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 1.2 }}
//             className="absolute top-0 left-0 w-full h-full"
//           >
//             <Image
//               src={slides[index].img}
//               alt={`Slide ${index + 1}`}
//               fill
//               className="object-cover"
//             />
//             <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-white px-6">
//               <motion.h1
//                 initial={{ opacity: 0, y: 40 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 1 }}
//                 className="text-5xl md:text-6xl font-bold mb-6"
//               >
//                 {slides[index].quote}
//               </motion.h1>
//               <p className="max-w-2xl text-lg mb-8">
//                 Experience world-class healthcare with a personal touch.
//               </p>
//               <button className="bg-blue-600 px-8 py-3 rounded-md hover:bg-blue-700 text-lg transition">
//                 Learn More
//               </button>
//             </div>
//           </motion.div>
//         </AnimatePresence>
//       </section>

//       {/* ===== ABOUT ===== */}
//       <section className="max-w-6xl mx-auto px-6 md:px-12 py-20 grid md:grid-cols-2 gap-12 items-center">
//         <Image
//           src="/about.jpg"
//           alt="About"
//           width={500}
//           height={400}
//           className="rounded-xl shadow-lg"
//         />
//         <div>
//           <h2 className="text-3xl font-bold text-blue-700 mb-4">
//             About Our Hospital
//           </h2>
//           <p className="text-gray-600 mb-4">
//             For over 20 years, we’ve been committed to providing exceptional
//             medical care through advanced technology, expert doctors, and
//             compassionate service.
//           </p>
//           <p className="text-gray-600 mb-6">
//             From emergency care to specialty treatments, we ensure your
//             well-being with world-class facilities and a caring approach.
//           </p>
//           <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
//             Learn More
//           </button>
//         </div>
//       </section>

//       {/* ===== OUR SPECIALITIES ===== */}
//       <section className="bg-blue-50 py-20">
//         <div className="max-w-7xl mx-auto px-6 md:px-12">
//           <div className="flex justify-between items-center mb-10">
//             <h2 className="text-3xl font-bold text-blue-700">Our Specialities</h2>
//             <a href="#" className="text-blue-600 font-medium hover:underline hover:text-blue-800 transition">
//               View All →
//             </a>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {[
//               {
//                 title: "Cardiac Sciences",
//                 desc:
//                   "Our Cardiac Sciences Department combines the expertise of renowned cardiologists and cutting-edge technology.",
//                 img: "/speciality1.jpg",
//               },
//               {
//                 title: "Orthopedics",
//                 desc:
//                   "Our Orthopedic team provides comprehensive care for bones, joints, and muscles using advanced surgical techniques.",
//                 img: "/speciality2.jpg",
//               },
//               {
//                 title: "Neurosciences",
//                 desc:
//                   "The Department of Neuroscience brings together Neurology, Neurosurgery, and Neuro-rehabilitation under one roof.",
//                 img: "/speciality3.jpg",
//               },
//               {
//                 title: "Gastro Sciences",
//                 desc:
//                   "Our expert gastroenterologists offer specialized care for stomach, liver, and intestinal disorders.",
//                 img: "/speciality4.jpg",
//               },
//             ].map((item, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.2 }}
//                 viewport={{ once: true }}
//                 className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
//               >
//                 <Image
//                   src={item.img}
//                   alt={item.title}
//                   width={400}
//                   height={250}
//                   className="object-cover w-full h-48"
//                 />
//                 <div className="p-4 text-left">
//                   <h3 className="text-lg font-semibold text-blue-700 mb-2">
//                     {item.title}
//                   </h3>
//                   <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
//                     {item.desc}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ===== SOCIAL MEDIA UPDATES ===== */}
//       <section className="bg-white py-20">
//         <div className="max-w-7xl mx-auto px-6 md:px-12">
//           <h2 className="text-3xl font-bold text-[#B0172F] mb-10">
//             Social Media Updates
//           </h2>
//           <div className="flex space-x-6 overflow-x-auto scrollbar-hide pb-6">
//             {posts.map((post) => (
//               <motion.div
//                 key={post.id}
//                 whileHover={{ scale: 1.03 }}
//                 className="min-w-[280px] sm:min-w-[320px] bg-white border rounded-2xl shadow-md hover:shadow-xl cursor-pointer transition"
//                 onClick={() => setSelectedPost(post)}
//               >
//                 <div className="p-4">
//                   <div className="flex items-center space-x-2 mb-3">
//                     <Image
//                       src={logo}
//                       alt="Logo"
//                       width={30}
//                       height={30}
//                       className="rounded-full"
//                     />
//                     <div>
//                       <h4 className="font-semibold text-gray-800">MAX Health</h4>
//                       <p className="text-gray-500 text-xs">{post.time}</p>
//                     </div>
//                     <span className="ml-auto text-blue-600 text-lg">f</span>
//                   </div>
//                   <h5 className="text-sm font-medium mb-2 line-clamp-2">
//                     {post.title}
//                   </h5>
//                   <p className="text-sm text-gray-600 line-clamp-2">
//                     {post.desc}
//                   </p>
//                 </div>
//                 <Image
//                   src={post.img}
//                   alt={post.title}
//                   width={400}
//                   height={250}
//                   className="object-cover w-full h-44 rounded-b-2xl"
//                 />
//               </motion.div>
//             ))}
//           </div>

//           {/* Popup */}
//           <AnimatePresence>
//             {selectedPost && (
//               <motion.div
//                 className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 onClick={() => setSelectedPost(null)}
//               >
//                 <motion.div
//                   className="bg-white max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl"
//                   initial={{ scale: 0.8 }}
//                   animate={{ scale: 1 }}
//                   exit={{ scale: 0.8 }}
//                   onClick={(e) => e.stopPropagation()}
//                 >
//                   <Image
//                     src={selectedPost.img}
//                     alt={selectedPost.title}
//                     width={600}
//                     height={350}
//                     className="object-cover w-full h-60"
//                   />
//                   <div className="p-5">
//                     <h3 className="text-xl font-semibold text-[#B0172F] mb-2">
//                       {selectedPost.title}
//                     </h3>
//                     <p className="text-gray-600 text-sm mb-4">
//                       {selectedPost.desc}
//                     </p>
//                     <button
//                       className="bg-[#B0172F] text-white px-5 py-2 rounded-md hover:bg-[#911127] transition"
//                       onClick={() => setSelectedPost(null)}
//                     >
//                       Close
//                     </button>
//                   </div>
//                 </motion.div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </section>

//       {/* ===== FOOTER ===== */}
//       <footer className="bg-blue-900 text-white pt-10 pb-4">
//         <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-4 gap-8">
//           <div>
//             <div className="flex items-center space-x-2 mb-3">
//               <Image src={logo} alt="Hospital Logo" width={50} height={40} />
//               <span className="text-xl font-bold text-white">MAX HOSPITAL</span>
//             </div>
//             <p className="text-blue-100 text-sm mb-3 leading-relaxed">
//               MAX Hospital delivers trusted medical care, modern facilities, and
//               compassionate services to every patient, every day.
//             </p>
//             <div className="flex space-x-3 mt-2">
//               <a href="#" className="hover:text-blue-300 transition">🌐</a>
//               <a href="#" className="hover:text-blue-300 transition">📘</a>
//               <a href="#" className="hover:text-blue-300 transition">📸</a>
//               <a href="#" className="hover:text-blue-300 transition">🐦</a>
//             </div>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-3 border-b border-blue-700 pb-1">
//               Quick Links
//             </h3>
//             <ul className="space-y-1 text-blue-100 text-sm">
//               {["Home", "About Us", "Departments", "Doctors", "Patient Login", "Contact"].map((item) => (
//                 <li key={item}>
//                   <a href="#" className="hover:text-blue-300 transition">
//                     {item}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-3 border-b border-blue-700 pb-1">
//               Departments
//             </h3>
//             <ul className="space-y-1 text-blue-100 text-sm">
//               {["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Dermatology", "Surgery"].map(
//                 (dept) => (
//                   <li key={dept}>
//                     <a href="#" className="hover:text-blue-300 transition">
//                       {dept}
//                     </a>
//                   </li>
//                 )
//               )}
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-3 border-b border-blue-700 pb-1">
//               Contact Info
//             </h3>
//             <ul className="space-y-1 text-blue-100 text-sm">
//               <li>📍 123 Health Avenue, Kochi</li>
//               <li>📞 +91 98765 43210</li>
//               <li>📧 info@maxhospital.com</li>
//               <li>🕐 Mon–Sat: 8 AM – 8 PM</li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-blue-800 mt-6 pt-3 text-center text-blue-200 text-xs">
//           © {new Date().getFullYear()} MAX Hospital | All Rights Reserved
//         </div>
//       </footer>
//     </div>
//   );
// }



"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AureaCareLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const name = "AureaCare Health"; // New hospital name

  // Parallax refs
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollY } = useScroll({ target: typeof window !== "undefined" ? undefined : undefined });
  // subtle parallax transforms
  const heroY = useTransform(scrollY, [0, 600], [0, -80]);
  const accentY = useTransform(scrollY, [0, 600], [0, -40]);

  useEffect(() => {
    // small accessibility: close menu on resize
    const handler = () => setMenuOpen(false);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const specialties = [
    { title: "Cardiology", desc: "Advanced cardiac care & minimally invasive procedures" },
    { title: "Orthopedics", desc: "Joint preservation & rapid recovery protocols" },
    { title: "Neurology", desc: "Comprehensive neuro care & rehabilitation" },
    { title: "Pediatrics", desc: "Child-first care with modern diagnostics" },
  ];

  const posts = [
    { id: 1, title: "Year-round Screening", time: "2h ago", img: "/social1.jpg" },
    { id: 2, title: "Immunization Drive", time: "1d ago", img: "/social2.jpg" },
    { id: 3, title: "Infection Prevention", time: "3d ago", img: "/social3.jpg" },
  ];

  return (
    <div className="min-h-screen font-sans text-slate-800 bg-gradient-to-b from-white via-teal-50 to-white">
      {/* NAVBAR */}
      <header className="backdrop-blur-sm sticky top-0 z-40 bg-white/60 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-md">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2v20" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M6 8c0 3.3 3 6 6 6s6-2.7 6-6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="text-lg font-semibold text-slate-800">{name}</div>
                <div className="text-xs text-slate-500 -mt-0.5">Modern care • Compassionate people</div>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-slate-700 font-medium">
            <a href="#home" className="hover:text-teal-600 transition">Home</a>
            <a href="#specialties" className="hover:text-teal-600 transition">Specialties</a>
            <a href="#doctors" className="hover:text-teal-600 transition">Doctors</a>
            <a href="#updates" className="hover:text-teal-600 transition">Updates</a>
            <a href="#contact" className="hover:text-teal-600 transition">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
  <button className="hidden md:inline-flex items-center gap-2 bg-white text-teal-700 border border-teal-200 px-4 py-2 rounded-full shadow-sm hover:bg-teal-50 transition">
       <a href="/login">Login</a>
    
  </button>
  <button className="hidden md:inline-flex items-center gap-2 bg-teal-500 text-white px-4 py-2 rounded-full shadow hover:scale-[1.01] transition transform">
      <a href="/register">Register</a>
    
  </button>
  <button className="hidden md:inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full shadow hover:scale-[1.01] transition transform">
    Book Visit
  </button>

  <button className="md:hidden p-2 rounded-md" onClick={() => setMenuOpen((s) => !s)}>
    <span className="text-2xl">{menuOpen ? "✕" : "☰"}</span>
  </button>
</div>

        </div>

        {/* mobile menu */}
        {menuOpen && (
          <div className="md:hidden px-6 pb-4">
            <div className="flex flex-col gap-3 text-slate-700">
              <a href="#home" className="p-2 rounded-md hover:bg-slate-50">Home</a>
              <a href="#specialties" className="p-2 rounded-md hover:bg-slate-50">Specialties</a>
              <a href="#doctors" className="p-2 rounded-md hover:bg-slate-50">Doctors</a>
              <a href="#updates" className="p-2 rounded-md hover:bg-slate-50">Updates</a>
              <a href="#contact" className="p-2 rounded-md hover:bg-slate-50">Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <main id="home" ref={heroRef} className="relative overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 left-1/2 w-[900px] h-[500px] -translate-x-1/2 rounded-3xl blur-3xl opacity-30 bg-gradient-to-r from-teal-300 to-teal-600 transform-gpu" />
        </motion.div>

        <section className="relative pt-16 pb-20">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight"
              >
                Care that feels as modern as it is human.
              </motion.h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-slate-600 max-w-xl">
                At {name}, we blend gentle patient-first care with world-class technology. Fast access, clear guidance, and treatment plans tailored to you.
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="flex gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 bg-teal-600 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition">Get Care</a>
                <a href="#specialties" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition">Our Services</a>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="mt-6 flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-slate-900">24/7</span>
                  <span className="text-sm text-slate-500">Emergency Care</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-slate-900">500+</span>
                  <span className="text-sm text-slate-500">Experienced Staff</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-slate-900">150k</span>
                  <span className="text-sm text-slate-500">Patients Cared</span>
                </div>
              </motion.div>
            </div>

            <div className="relative">
              <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative h-80 md:h-96 bg-gradient-to-br from-white to-teal-50">
                  <Image src="/home1.jpg" alt="hero" fill className="object-cover" />
                  <div className="absolute bottom-6 left-6 bg-white/70 backdrop-blur-sm rounded-2xl px-4 py-3 shadow">
                    <div className="text-sm font-semibold text-slate-900">Heart & Vascular</div>
                    <div className="text-xs text-slate-600">Precision diagnostics • Minimally invasive</div>
                  </div>
                </div>
              </motion.div>

              <motion.div style={{ y: accentY }} className="absolute -right-6 -bottom-10 w-56 h-56 rounded-2xl bg-gradient-to-tr from-teal-400 to-teal-600 opacity-60 blur-sm transform-gpu" />
            </div>
          </div>
        </section>
      </main>

      {/* SPECIALTIES */}
      <section id="specialties" className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Our Specialties</h2>
            <p className="text-slate-500 text-sm">Comprehensive departments with coordinated care.</p>
          </div>
          <a href="#" className="text-teal-600 font-medium hidden md:inline">Explore all →</a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((s, i) => (
            <motion.div key={s.title} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 16 }} transition={{ delay: i * 0.08 }} viewport={{ once: true }} className="bg-white rounded-2xl p-5 shadow hover:shadow-lg transition">
              <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center mb-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2v20" stroke="#0f766e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h4 className="font-semibold text-slate-900">{s.title}</h4>
              <p className="text-sm text-slate-500 mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DOCTORS / TEAM */}
      <section id="doctors" className="bg-teal-50 py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900">Meet a few of our specialists</h3>
            <a href="#" className="text-teal-700 font-medium hidden md:inline">View all doctors</a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white rounded-2xl p-4 shadow-md hover:scale-[1.01] transition">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-lg font-semibold">Dr</div>
                  <div>
                    <div className="font-semibold">Dr. Priya Menon</div>
                    <div className="text-sm text-slate-500">Cardiologist</div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-3">Patient-focused care, board-certified, with 12+ years of experience.</p>
                <div className="mt-3 flex gap-3">
                  <button className="px-3 py-2 rounded-full border border-slate-200 text-sm">Profile</button>
                  <button className="px-3 py-2 rounded-full bg-teal-600 text-white text-sm">Book</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL / UPDATES */}
      <section id="updates" className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-900">Latest updates</h3>
          <a href="#" className="text-teal-600 font-medium hidden md:inline">See all</a>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {posts.map((p) => (
            <motion.div key={p.id} whileHover={{ scale: 1.02 }} className="min-w-[280px] bg-white rounded-2xl shadow p-4 flex-shrink-0">
              <div className="relative h-40 w-full rounded-lg overflow-hidden">
                <Image src={p.img} alt={p.title} fill className="object-cover" />
              </div>
              <div className="mt-3">
                <div className="font-semibold text-slate-900">{p.title}</div>
                <div className="text-xs text-slate-500 mt-1">{p.time}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="bg-gradient-to-br from-teal-700 to-teal-800 text-white mt-10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-2xl font-bold">{name}</div>
            <p className="text-slate-200 mt-2 text-sm">Trusted care, modern facilities, and people who listen.</p>
          </div>

          <div>
            <h4 className="font-semibold">Contact</h4>
            <p className="text-sm text-teal-100 mt-2">📍 88 Wellness Avenue, Bengaluru</p>
            <p className="text-sm text-teal-100">📞 +91 98765 43210</p>
            <p className="text-sm text-teal-100">📧 hello@aureacare.health</p>
          </div>

          <div>
            <h4 className="font-semibold">Quick links</h4>
            <ul className="mt-2 text-sm space-y-2 text-teal-100">
              <li><a href="#specialties" className="hover:underline">Specialties</a></li>
              <li><a href="#doctors" className="hover:underline">Doctors</a></li>
              <li><a href="#updates" className="hover:underline">News</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 py-4 text-center text-sm">© {new Date().getFullYear()} {name} — All rights reserved</div>
      </footer>
    </div>
  );
}
