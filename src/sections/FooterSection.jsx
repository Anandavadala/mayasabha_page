import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const goldTextGradient = {
  background: "linear-gradient(120deg, #fff3c4 0%, #d4a94d 40%, #8c6b2a 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

// Extremely subtle, premium glass style requested by user
const softGlassStyle = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255, 215, 120, 0.15)", // 0.15 is close to 0.2, feels softer
};

// Form input specific style to balance the left side
const inputGlassStyle = {
  background: "rgba(255,255,255,0.02)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(245, 210, 122, 0.25)",
};

const FooterSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const formRef = useRef(null);
  const detailsRef = useRef(null);
  const footerNavRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none", // Clean, no weird replays
      }
    });

    // Step 2: Big text appears (y: 40 -> 0, duration: 1)
    tl.to(headerRef.current.children, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.1, // Slight stagger between subhead and main head
    });

    // Step 3 & 4: Small pause (0.25s), then clean form appearance (y: 30 -> 0, duration: 0.8)
    const formElements = gsap.utils.toArray(".form-item", formRef.current);
    tl.to(
      formElements,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
      },
      "+=0.25" // The explicit pause requested to create cinematic flow
    );

    // Fade in the premium location card from the right
    const detailItems = gsap.utils.toArray(".detail-item", detailsRef.current);
    tl.to(
      detailItems,
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "<0.15" // Overlap so details start just 0.15s after the form starts
    );

    // Footer Navigation Fade In (Cinematic Landing)
    gsap.to(footerNavRef.current, {
      scrollTrigger: {
        trigger: footerNavRef.current,
        start: "top 90%",
      },
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
    });

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative w-full bg-[#000000] overflow-hidden pt-[15vh]">
      {/* Step 1: Background Gradient */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at top, #110d06 0%, #000000 70%)" }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-10 flex flex-col items-center">
        
        {/* Top -> Big Text (Hero) */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-16 w-full">
           <p className="text-[0.65rem] md:text-sm font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mb-4 opacity-80" style={{ ...goldTextGradient, opacity: 0, transform: "translateY(40px)" }}>
              Together we can create something inspirational
           </p>
           <h2 className="text-white text-7xl md:text-[9.5rem] uppercase tracking-[-0.03em] leading-[0.85] font-black" style={{ opacity: 0, transform: "translateY(40px)" }}>
              LET'S TALK
           </h2>
        </div>

        {/* Split Content: Form (Left) & Details (Right) */}
        <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* LEFT: Clean Form */}
          <div ref={formRef} className="w-full lg:w-3/5 flex flex-col gap-5">
               
               {/* Name Input */}
               <div className="form-item relative group w-full" style={{ opacity: 0, transform: "translateY(30px)" }}>
                 <input 
                   type="text" 
                   id="name"
                   className="w-full rounded-xl px-6 pt-7 pb-3 text-white placeholder-transparent focus:outline-none focus:border-[#F5D27A] focus:shadow-[0_0_8px_rgba(245,210,122,0.2)] transition-all duration-300 peer"
                   style={inputGlassStyle}
                   placeholder=" "
                 />
                 <label htmlFor="name" className="absolute left-6 top-5 text-[rgba(255,255,255,0.5)] uppercase tracking-widest text-xs transition-all duration-300 peer-placeholder-shown:top-[1.1rem] peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[0.6rem] peer-focus:text-[#F5D27A] pointer-events-none">
                   Your Name
                 </label>
               </div>

               {/* Email Input */}
               <div className="form-item relative group w-full" style={{ opacity: 0, transform: "translateY(30px)" }}>
                 <input 
                   type="email" 
                   id="email"
                   className="w-full rounded-xl px-6 pt-7 pb-3 text-white placeholder-transparent focus:outline-none focus:border-[#F5D27A] focus:shadow-[0_0_8px_rgba(245,210,122,0.2)] transition-all duration-300 peer"
                   style={inputGlassStyle}
                   placeholder=" "
                 />
                 <label htmlFor="email" className="absolute left-6 top-5 text-[rgba(255,255,255,0.5)] uppercase tracking-widest text-xs transition-all duration-300 peer-placeholder-shown:top-[1.1rem] peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[0.6rem] peer-focus:text-[#F5D27A] pointer-events-none">
                   Email Address
                 </label>
               </div>

               {/* Textarea */}
               <div className="form-item relative group w-full" style={{ opacity: 0, transform: "translateY(30px)" }}>
                 <textarea 
                   id="message"
                   rows="5"
                   className="w-full rounded-xl px-6 pt-7 pb-3 text-white placeholder-transparent focus:outline-none focus:border-[#F5D27A] focus:shadow-[0_0_8px_rgba(245,210,122,0.2)] transition-all duration-300 peer resize-none"
                   style={inputGlassStyle}
                   placeholder=" "
                 ></textarea>
                 <label htmlFor="message" className="absolute left-6 top-5 text-[rgba(255,255,255,0.5)] uppercase tracking-widest text-xs transition-all duration-300 peer-placeholder-shown:top-[1.1rem] peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[0.6rem] peer-focus:text-[#F5D27A] pointer-events-none">
                   Brief Us Your Requirement
                 </label>
               </div>

               {/* Submit Button (Simple, soft gold fill, slight lift) */}
               <div className="form-item mt-4 w-full" style={{ opacity: 0, transform: "translateY(30px)" }}>
                  <button className="w-full bg-[rgba(255,255,255,0.02)] border border-[rgba(255,215,120,0.2)] hover:bg-[rgba(212,169,77,0.15)] hover:border-[rgba(212,169,77,0.4)] hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)] text-white font-bold uppercase tracking-widest py-4 rounded-xl transition-all duration-300 ease-out hover:-translate-y-[2px]">
                    Submit Inquiry
                  </button>
               </div>
          </div>

          {/* RIGHT: Contact Details */}
          <div ref={detailsRef} className="w-full lg:w-2/5 flex flex-col justify-center mt-10 lg:mt-0 lg:pl-5">
               
               {/* Premium Location Card */}
               <div 
                 className="detail-item group relative p-8 md:p-10 rounded-2xl transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
                 style={{ ...softGlassStyle, opacity: 0, transform: "translateX(40px)" }}
               >
                  {/* Location Header */}
                  <div className="flex items-start gap-5">
                    {/* SVG Location Icon */}
                    <div className="mt-1 w-10 h-10 rounded-full bg-[rgba(255,215,120,0.05)] flex items-center justify-center border border-[rgba(255,215,120,0.1)] group-hover:scale-110 group-hover:bg-[rgba(212,169,77,0.1)] transition-all duration-500 shrink-0">
                      <svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 1C4.58172 1 1 4.58172 1 9C1 15 9 21 9 21C9 21 17 15 17 9C17 4.58172 13.4183 1 9 1Z" stroke="#d4a94d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <circle cx="9" cy="9" r="3" stroke="#d4a94d" strokeWidth="1.5"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[#F5D27A] text-xl md:text-2xl font-black uppercase tracking-widest mb-2" style={goldTextGradient}>
                        Hyderabad, India
                      </h3>
                      <p className="text-[rgba(255,255,255,0.6)] text-sm leading-relaxed mb-6">
                        Flat No. 1-62/5/203, Kavuri Supreme Enclave,<br/>
                        Kavuri Hills, Madhapur - 500033
                      </p>
                      
                      {/* View on Map Link */}
                      <a 
                        href="https://www.google.com/maps?cid=7824771547256711391&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYASAA&hl=en-US&source=embed" 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-[#d4a94d] text-[0.65rem] font-bold uppercase tracking-widest group/link"
                      >
                        <span className="group-hover/link:underline underline-offset-4 decoration-[rgba(212,169,77,0.5)]">View on Map</span>
                        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover/link:translate-x-1 transition-transform duration-300">
                          <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-[1px] bg-gradient-to-r from-[rgba(255,215,120,0.1)] via-[rgba(255,215,120,0.05)] to-transparent my-8"></div>

                  {/* Contact Info */}
                  <div className="flex flex-col gap-5 pl-[60px]">
                    {/* Phone */}
                    <div className="flex items-center gap-4 group/contact cursor-default">
                      <div className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.02)] flex items-center justify-center border border-[rgba(255,255,255,0.05)] transition-colors duration-300 group-hover/contact:border-[#F5D27A] shrink-0">
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[rgba(255,255,255,0.35)] group-hover/contact:text-[#F5D27A] transition-colors duration-300">
                          <path d="M14.6666 12.6133C14.6666 12.92 14.5866 13.2333 14.42 13.5266C14.2533 13.82 14.04 14.08 13.78 14.3066C13.2666 14.7733 12.6866 15.02 12.04 15.0466C11.3466 15.08 10.5333 14.92 9.6 14.5666C8.66665 14.2133 7.73331 13.6866 6.8 12.9866C5.86665 12.2866 4.97998 11.4866 4.13998 10.5866C3.31331 9.67998 2.55998 8.71998 1.87998 7.70665C1.21331 6.69331 0.726649 5.69998 0.419982 4.72665C0.113316 3.75331 -0.0133504 2.85998 0.0133162 2.04665C0.0399829 1.41331 0.28665 0.846649 0.753316 0.346649C0.979983 0.106649 1.23998 -0.0533509 1.53332 0.0133157C1.82665 0.0799824 2.13332 0.239982 2.45332 0.493316L4.71998 2.43332C4.98665 2.65998 5.17998 2.87998 5.29998 3.09332C5.41998 3.30665 5.46665 3.51332 5.43998 3.71332C5.39998 3.97998 5.29332 4.23332 5.11998 4.47332L4.09332 5.76665C4.01332 5.87332 3.98665 5.98665 4.01332 6.10665C4.03998 6.22665 4.09332 6.34665 4.17332 6.46665C4.42665 6.87998 4.77332 7.33998 5.21332 7.84665C5.66665 8.35332 6.13332 8.84665 6.61332 9.32665C7.09332 9.79331 7.57332 10.2333 8.05332 10.6466C8.54665 11.06 8.99998 11.3866 9.41332 11.6266C9.53332 11.6933 9.64665 11.7333 9.75332 11.7466C9.85998 11.76 9.97332 11.7333 10.0933 11.6666L11.4666 10.7466C11.7066 10.5866 11.9666 10.4866 12.2466 10.4466C12.4466 10.42 12.6533 10.46 12.8666 10.5666C13.08 10.6733 13.3 10.8533 13.5266 11.1066L15.6066 13.2533C15.86 13.56 16.0266 13.8533 16.1066 14.1333C16.1866 14.4133 16.1866 14.6533 16.1066 14.8533L14.6666 12.6133Z" fill="currentColor"/>
                        </svg>
                      </div>
                      <p className="text-[rgba(255,255,255,0.6)] text-sm group-hover/contact:text-[#F5D27A] transition-colors duration-300">+(91) 966-663-8123</p>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-4 group/contact cursor-default">
                      <div className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.02)] flex items-center justify-center border border-[rgba(255,255,255,0.05)] transition-colors duration-300 group-hover/contact:border-[#F5D27A] shrink-0">
                        <svg width="14" height="10" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[rgba(255,255,255,0.35)] group-hover/contact:text-[#F5D27A] transition-colors duration-300">
                          <path d="M1 2C1 1.44772 1.44772 1 2 1H16C16.5523 1 17 1.44772 17 2V12C17 12.5523 16.5523 13 16 13H2C1.44772 13 1 12.5523 1 12V2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M1 3L9 8L17 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <p className="text-[rgba(255,255,255,0.6)] text-sm group-hover/contact:text-[#F5D27A] transition-colors duration-300">contact@mayasabhastudios.com</p>
                    </div>
                  </div>
               </div>
          </div>
        </div>

        {/* Cinematic Fade Between Sections */}
        <div className="w-full h-[120px] mt-16" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 50%, #000000 100%)" }}></div>

        {/* Massive Footer Navigation (4-Column Layout) */}
        <div 
          ref={footerNavRef}
          className="w-full border-t border-[rgba(245,210,122,0.15)] shadow-[0_-10px_30px_rgba(245,210,122,0.05)] pt-16 pb-16 flex flex-col lg:flex-row justify-between gap-12 lg:gap-8"
          style={{ opacity: 0, transform: "translateY(40px)" }}
        >
          
          {/* Col 1: Logo & Tagline */}
          <div className="flex flex-col gap-6 lg:w-1/4">
             <h2 className="text-xl font-black uppercase tracking-widest" style={{ background: "linear-gradient(120deg, #F5D27A, #c89b3c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
               MAYASABHA
             </h2>
             <p className="text-[rgba(255,255,255,0.35)] text-xs leading-relaxed max-w-[250px]">
               Premium post-production, VFX, and color grading studio based in Hyderabad, India. Elevating cinematic storytelling.
             </p>
          </div>

          {/* Col 2: Useful Links */}
          <div className="flex flex-col lg:w-1/5 items-start">
             <h4 className="text-white font-bold uppercase tracking-widest text-[0.65rem] mb-6 relative inline-block cursor-default group">
                <span className="relative z-10">Quick Links</span>
                <span className="absolute left-0 -bottom-2 w-0 h-[1px] bg-[#F5D27A] transition-all duration-300 group-hover:w-full"></span>
             </h4>
             <ul className="flex flex-col w-full">
               {['Home', 'About Us', 'Portfolio', 'Contact'].map((link, i) => (
                 <li key={i} className="border-b border-[rgba(255,255,255,0.05)] pb-3 mb-3 last:border-0 last:pb-0 last:mb-0">
                   <a href="#" className="inline-block text-[rgba(255,255,255,0.5)] text-sm hover:text-[#F5D27A] hover:translate-x-[3px] transition-all duration-300 ease-out">{link}</a>
                 </li>
               ))}
             </ul>
          </div>

          {/* Col 3: Services */}
          <div className="flex flex-col lg:w-1/5 items-start">
             <h4 className="text-white font-bold uppercase tracking-widest text-[0.65rem] mb-6 relative inline-block cursor-default group">
                <span className="relative z-10">Services</span>
                <span className="absolute left-0 -bottom-2 w-0 h-[1px] bg-[#F5D27A] transition-all duration-300 group-hover:w-full"></span>
             </h4>
             <ul className="flex flex-col gap-4">
               {['Data Management', 'Post Production', 'Publicity Design'].map((link, i) => (
                 <li key={i}>
                   <a href="#" className="inline-block text-[rgba(255,255,255,0.5)] text-sm hover:text-[#F5D27A] hover:translate-x-[3px] transition-all duration-300 ease-out">{link}</a>
                 </li>
               ))}
             </ul>
          </div>

          {/* Col 4: Follow Us & Contact */}
          <div className="flex flex-col lg:w-1/4 items-start">
             <h4 className="text-white font-bold uppercase tracking-widest text-[0.65rem] mb-6 relative inline-block cursor-default group">
                <span className="relative z-10">Connect</span>
                <span className="absolute left-0 -bottom-2 w-0 h-[1px] bg-[#F5D27A] transition-all duration-300 group-hover:w-full"></span>
             </h4>
             
             {/* Social Icons */}
             <div className="flex gap-5 mb-8">
               <img src={`${import.meta.env.BASE_URL}images/insta.svg`} alt="Instagram" className="w-4 h-4 opacity-70 hover:opacity-100 hover:-translate-y-1 hover:drop-shadow-[0_0_8px_rgba(245,210,122,0.5)] cursor-pointer transition-all duration-300 invert" />
               <img src={`${import.meta.env.BASE_URL}images/yt.svg`} alt="Youtube" className="w-4 h-4 opacity-70 hover:opacity-100 hover:-translate-y-1 hover:drop-shadow-[0_0_8px_rgba(245,210,122,0.5)] cursor-pointer transition-all duration-300 invert" />
               <img src={`${import.meta.env.BASE_URL}images/tiktok.svg`} alt="Twitter" className="w-4 h-4 opacity-70 hover:opacity-100 hover:-translate-y-1 hover:drop-shadow-[0_0_8px_rgba(245,210,122,0.5)] cursor-pointer transition-all duration-300 invert" />
             </div>

             {/* Contact Actions */}
             <ul className="flex flex-col gap-4">
                <li>
                  <a href="#" className="flex items-center gap-3 text-[rgba(255,255,255,0.5)] text-sm hover:text-[#F5D27A] hover:translate-x-[3px] transition-all duration-300 ease-out group">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50 group-hover:opacity-100 transition-opacity"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    Call
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-3 text-[rgba(255,255,255,0.5)] text-sm hover:text-[#F5D27A] hover:translate-x-[3px] transition-all duration-300 ease-out group">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50 group-hover:opacity-100 transition-opacity"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-3 text-[rgba(255,255,255,0.5)] text-sm hover:text-[#F5D27A] hover:translate-x-[3px] transition-all duration-300 ease-out group">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50 group-hover:opacity-100 transition-opacity"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    Email
                  </a>
                </li>
             </ul>
          </div>
        </div>

      </div>

      {/* Deep Bottom Copyright Bar (Full Width) */}
      <div className="relative z-10 w-full bg-[#050505] px-5 md:px-10 py-6 flex flex-col md:flex-row justify-center md:justify-between items-center text-[rgba(255,255,255,0.3)] text-[0.65rem] uppercase tracking-[0.2em] border-t border-[rgba(255,255,255,0.02)]">
        <p className="mb-4 md:mb-0 text-center md:text-left">Copyright © MAYASABHA STUDIOS PRIVATE LIMITED. All Rights Reserved.</p>
        
        <div className="flex items-center gap-7">
          <p className="hover:text-white cursor-pointer transition-colors">Privacy Policy</p>
          <p className="hover:text-white cursor-pointer transition-colors">Terms of Service</p>
        </div>

        {/* Scroll to Top Button (Absolute Right on Desktop) */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#111] border border-[rgba(255,215,120,0.15)] hover:border-[#F5D27A] items-center justify-center rounded transition-colors duration-300 hover:shadow-[0_0_10px_rgba(245,210,122,0.2)] group"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#808080] group-hover:text-[#F5D27A] transition-colors"><polyline points="18 15 12 9 6 15"></polyline></svg>
        </button>
      </div>

    </section>
  );
};

export default FooterSection;
