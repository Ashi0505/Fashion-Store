import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
      section.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCwZNalhO9vvdtMj3jvlFKUdCPl2gPBAnc1eL4ESCMcwOlwWf3KS70ij8f4bsxd2X5bvpXm3MgsdZKkxII3oLCqxlFVKkUHX0NjbTada7_GaKPCJcq3ZtTP8JjpmBKNAZXuA8CxZr_g9oldJCeN_1hqPACv6XJ2m3nP_WI5kHfOdcT-6TwyMu3uyQyxFsQmUdGIiAfpwlS29FA4FCFmTi3uvGuAwNybwp6M8euG10ywyIfQBPg-KPsbKq0HyP8WpysXOelEx3teIAY')" }}
        ></div>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-margin-mobile">
          <span className="font-label-caps text-label-caps text-white mb-6 tracking-[0.4em] opacity-90">ESTABLISHED 2024</span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-[84px] text-white leading-none mb-12 drop-shadow-2xl">Summer 2026 Collection</h1>
          <a className="group relative px-12 py-4 bg-white text-primary font-label-caps text-label-caps tracking-widest overflow-hidden transition-all duration-500 hover:text-white" href="#explore">
            <span className="relative z-10">DISCOVER</span>
            <div className="absolute inset-0 bg-primary translate-y-full transition-transform duration-500 group-hover:translate-y-0"></div>
          </a>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="material-symbols-outlined text-white text-4xl font-extralight">expand_more</span>
        </div>
      </section>

      {/* Aesthetic Intro */}
      <section className="py-section-gap px-margin-desktop max-w-max-width mx-auto" id="explore">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 mb-12 md:mb-0">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-8">The Art of Refined Silence</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">Our Summer 2026 collection explores the intersection of architectural precision and organic fluid structures. Each piece is a testament to the quiet power of high-end craftsmanship.</p>
          </div>
          <div className="md:col-span-7 flex justify-end">
            <div 
              className="w-full h-[600px] bg-surface-container-low overflow-hidden relative" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBByYIRq9znirfJgGQq3vI-igkddPq2yqa89Zp92ICeyUL8c8Bb4vQrWR64GISkAIU6WVbUNrThgFEGq9nDGg2zffRIX2DZURx67wONogveQQeAyGWXCL0ejBhYgnhA91io69v4wsFXBgeU5VXsaWiGjGw9AQSxbIw41oy5kAnqM2sPLtPEc7-b0lI7R8ZNzO-fyV6u6HBmMWjo1EuKNoW05T5zsoFvvPutzwAOyzu5GTSVM4o2YdxFoInep1M49tia-mik0ZRolPQ')" }}
            ></div>
          </div>
        </div>
      </section>

      {/* Categories Bento-esque Grid */}
      <section className="px-margin-desktop max-w-max-width mx-auto pb-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter h-[800px] md:h-[600px]">
          {/* Women's */}
          <Link className="group relative md:col-span-1 overflow-hidden h-full" to="/womens">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBKiaoySX5MMe68SWEE5krhl7N9c14DmcGBQL__fZNnvWVUFWOMwk4H0HuKMavrichlQxd33J7GiHvpOD3cSK6qSt2IX5k_zcVNWCarevDEda-jo-tggPhA3lbq_IkdEKeLV-lxMcMxa3aQ2utiejXilSPVzFMcq-ghNoQQO-lbD92I-EXlfmJF3Ie2T7a432Ub0uHGLHFnU8KBTBTPsjmIaob3JebYLzw9rCmNhPGYaor0SIv6cmzBpYJ5dzWwHO7I5t0RFUtDU0I')" }}></div>
            <div className="editorial-overlay absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <div className="absolute bottom-8 left-8 z-10">
              <h3 className="font-headline-md text-white">Women's</h3>
              <p className="font-label-caps text-white text-[10px] tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">VIEW COLLECTION</p>
            </div>
          </Link>
          
          {/* Men's */}
          <Link className="group relative md:col-span-1 overflow-hidden h-full" to="/mens">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAKgnFJ40F6w8DHl9yL_rOQTR0o-8O0WT1568VQZftPgWFI4f2brIOnLXZIiSenoVqI9RzkaSvl8qIO6E8b760t2rlckJMZubbqiyHC6wN8QTlOxLH2BJ_am-12BzEIsZU10TKh9FhHiCZY4sntqyKhsOpj8h7jOTluVf2hbdo4wTIDZqyNUJ19P5pDTBDfa_4kr7VF2Kus-6Re0B_4aDTtiZ2zYFGylbEIvhCITCE_vf8lt36TCFDOUWiB7wz3GWIyozF-hqORo3g')" }}></div>
            <div className="editorial-overlay absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <div className="absolute bottom-8 left-8 z-10">
              <h3 className="font-headline-md text-white">Men's</h3>
              <p className="font-label-caps text-white text-[10px] tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">VIEW COLLECTION</p>
            </div>
          </Link>

          {/* Accessories */}
          <Link className="group relative md:col-span-1 overflow-hidden h-full" to="/accessories">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDwoc7Z_sE1Kuf9zslcT5rY0bizMGl1clgpzmKsbR5214C8vkH7emu7K2e4jMjsXyzzkb591fL8g_B96vR1oYZtgXrHYMUtNJwpwVolvUIKISexHgNRr1E1s63Rt0aR_AbhWRYhjZlfx-3NRgpkrOhnkPmHzTnGlyLTxSKvfKhAMFTKj5YF8jWp5lxVf0gLjCyyTc22prnX34yc__gLadQ1LFpVrf4FBVYCgN7qkHKaM44--XYzSdZHLsGrqsvheLRNXz1Bed7BShk')" }}></div>
            <div className="editorial-overlay absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <div className="absolute bottom-8 left-8 z-10">
              <h3 className="font-headline-md text-white">Accessories</h3>
              <p className="font-label-caps text-white text-[10px] tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">VIEW COLLECTION</p>
            </div>
          </Link>

          {/* Footwear */}
          <Link className="group relative md:col-span-1 overflow-hidden h-full" to="/footwear">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBGE0x4VVtwYivpNKiNzUbW7nWlM9Qo-a8FLiexM1tXhCwQCqvQbPc30dZ4Ru1FGQRzmJJE0Jm24xKclc9hgJAjU-5t73h6wLxGiwFLAUVg09nB_OpVVgqUx0a3jvfLN8QGW4RJY812KS7fk4UG4JTCvrA-9DDp-2J-5GXg9n7pzUSjSNHdAK6rNAmTWYxQW0SouB6JIUhv5CDtmBK5glItQw_M75FesE7wj00WI3NZlIVe2VKyhp4oF5sEA6VuaAFm0FxN1KquTuk')" }}></div>
            <div className="editorial-overlay absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <div className="absolute bottom-8 left-8 z-10">
              <h3 className="font-headline-md text-white">Footwear</h3>
              <p className="font-label-caps text-white text-[10px] tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">VIEW COLLECTION</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-surface py-section-gap">
        <div className="px-margin-desktop max-w-max-width mx-auto text-center">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-6">Join the Atelier</h2>
          <p className="font-body-lg text-on-surface-variant mb-12 max-w-xl mx-auto">Receive early access to limited editions and behind-the-scenes editorial content from our designers.</p>
          <form className="max-w-md mx-auto flex flex-col md:flex-row gap-4" onSubmit={e => e.preventDefault()}>
            <input className="flex-grow bg-transparent border-b border-primary py-4 px-2 font-label-caps text-[10px] tracking-widest focus:ring-0 focus:border-primary-container outline-none placeholder:text-outline" placeholder="EMAIL ADDRESS" type="email" required />
            <button className="bg-primary text-white font-label-caps text-label-caps px-8 py-4 tracking-widest hover:bg-on-surface-variant transition-colors">SUBSCRIBE</button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;
