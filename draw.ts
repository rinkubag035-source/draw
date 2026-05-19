export default function BastavRekhaArtSchool() {
  return (
    <div className="min-h-screen bg-[#120b07] text-[#f7ead7] overflow-hidden">
      {/* ===================================================== */}
      {/* HERO SECTION */}
      {/* ===================================================== */}

      <section className="relative min-h-screen flex items-center justify-center px-8 py-24 border-b border-orange-900/30">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_rgba(255,140,0,0.25),transparent_60%)]"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-block mb-6 px-5 py-2 rounded-full border border-orange-700/40 bg-orange-500/10 backdrop-blur-md">
              Bengali Heritage Inspired Art Academy
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tight">
              বাস্তব রেখা
              <span className="block text-orange-400">ART SCHOOL</span>
            </h1>

            <p className="mt-8 text-lg leading-9 text-orange-100/80 max-w-2xl">
              A cinematic Bengali art experience inspired by Shantiniketan,
              terracotta temples, Kolkata heritage, folk art traditions, and
              the imagination of young artists.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <button className="px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-400 transition-all duration-300 text-black font-bold shadow-2xl shadow-orange-500/20">
                Explore Academy
              </button>

              <button className="px-8 py-4 rounded-2xl border border-orange-700/40 hover:bg-orange-500/10 transition-all duration-300">
                Join Workshops
              </button>
            </div>
          </div>

          <div className="relative h-[650px]">
            <div className="absolute inset-0 rounded-[40px] border border-orange-800/30 bg-gradient-to-br from-orange-500/10 to-yellow-300/5 backdrop-blur-xl shadow-[0_0_100px_rgba(255,120,0,0.15)]"></div>

            <div className="absolute top-8 left-8 w-52 h-52 rounded-full bg-orange-500/20 blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-yellow-500/10 blur-3xl"></div>

            <div className="relative z-10 h-full flex items-center justify-center p-10">
              <div className="grid grid-cols-2 gap-6 w-full">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-44 rounded-3xl border border-orange-800/20 bg-[#24140d]/70 backdrop-blur-lg flex items-center justify-center hover:scale-105 transition-all duration-500"
                  >
                    <span className="text-orange-300 text-xl font-bold tracking-widest">
                      ART {i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* ABOUT SECTION */}
      {/* ===================================================== */}

      <section className="py-32 px-8 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-orange-500/10 rounded-[50px] blur-2xl"></div>

            <div className="relative border border-orange-700/30 rounded-[40px] p-10 bg-[#1b120d]/80 backdrop-blur-xl">
              <div className="grid grid-cols-2 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-3xl bg-gradient-to-br from-orange-400/20 to-yellow-100/5 border border-orange-900/30 flex items-center justify-center"
                  >
                    <span className="text-2xl font-bold text-orange-300">
                      Sketch {i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="uppercase tracking-[0.5em] text-orange-400 text-sm mb-5">
              About The Academy
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              Where Bengal’s
              <span className="block text-orange-400">Creativity Breathes</span>
            </h2>

            <p className="mt-8 text-lg leading-9 text-orange-100/75">
              Bastav Rekha Art School is designed as a cultural sanctuary where
              children, teenagers, and aspiring artists explore imagination,
              colors, stories, traditions, and modern artistic expression.
            </p>

            <div className="mt-12 grid md:grid-cols-2 gap-6">
              {[
                'Folk Art Workshops',
                'Terracotta Inspiration',
                'Bengali Cultural Heritage',
                'Modern Creative Illustration',
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-3xl border border-orange-800/20 bg-[#24140d]/60 hover:-translate-y-2 transition-all duration-300"
                >
                  <h3 className="text-xl font-bold text-orange-300">
                    {item}
                  </h3>
                  <p className="mt-3 text-orange-100/60 leading-7">
                    Artistic education inspired by Bengal renaissance aesthetics.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* COURSES SECTION */}
      {/* ===================================================== */}

      <section className="py-32 px-8 bg-[#1a0f0a] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[linear-gradient(to_right,rgba(255,120,0,0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,120,0,0.3)_1px,transparent_1px)] bg-[size:80px_80px]"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="uppercase tracking-[0.4em] text-orange-400 text-sm">
              Creative Learning
            </div>

            <h2 className="mt-5 text-6xl font-black">
              Explore Our Courses
            </h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
            {[
              'Sketching & Pencil Art',
              'Watercolor Painting',
              'Folk Art & Alpana',
              'Portrait Illustration',
              'Digital Creative Design',
              'Children Art Program',
            ].map((course, i) => (
              <div
                key={i}
                className="group rounded-[35px] border border-orange-800/20 bg-[#24140d]/70 overflow-hidden hover:-translate-y-3 transition-all duration-500 shadow-2xl"
              >
                <div className="h-72 bg-gradient-to-br from-orange-500/20 to-yellow-200/5 flex items-center justify-center text-4xl font-black text-orange-300">
                  0{i + 1}
                </div>

                <div className="p-8">
                  <h3 className="text-3xl font-black text-orange-100 group-hover:text-orange-300 transition-all duration-300">
                    {course}
                  </h3>

                  <p className="mt-5 leading-8 text-orange-100/60">
                    Artistic training blended with imagination, heritage, and
                    modern creative exploration.
                  </p>

                  <button className="mt-8 px-6 py-3 rounded-xl bg-orange-500/10 border border-orange-700/30 hover:bg-orange-500 hover:text-black transition-all duration-300 font-bold">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* GALLERY */}
      {/* ===================================================== */}

      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-10 flex-wrap mb-20">
            <div>
              <div className="uppercase tracking-[0.4em] text-orange-400 text-sm">
                Art Gallery
              </div>

              <h2 className="mt-5 text-6xl font-black">
                Imagination On Canvas
              </h2>
            </div>

            <p className="max-w-xl leading-8 text-orange-100/65">
              Every artwork is a living story inspired by Bengali culture,
              childhood imagination, and artistic freedom.
            </p>
          </div>

          <div className="columns-1 md:columns-2 xl:columns-4 gap-6 space-y-6">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className={`rounded-[30px] overflow-hidden border border-orange-800/20 bg-[#24140d]/70 break-inside-avoid ${
                  i % 3 === 0 ? 'h-[500px]' : i % 2 === 0 ? 'h-[400px]' : 'h-[300px]'
                } flex items-center justify-center text-3xl font-black text-orange-300 hover:scale-[1.02] transition-all duration-500`}
              >
                ARTWORK {i + 1}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* TEACHER SECTION */}
      {/* ===================================================== */}

      <section className="py-32 px-8 bg-[#1a0f0a] relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[700px] rounded-[40px] border border-orange-800/30 bg-gradient-to-br from-orange-500/10 to-yellow-100/5 overflow-hidden flex items-center justify-center text-5xl font-black text-orange-300">
            RAJDEEP BAG
          </div>

          <div>
            <div className="uppercase tracking-[0.4em] text-orange-400 text-sm mb-5">
              Founder & Teacher
            </div>

            <h2 className="text-6xl font-black leading-tight">
              The Artist Behind
              <span className="block text-orange-400">The Vision</span>
            </h2>

            <p className="mt-8 leading-9 text-lg text-orange-100/70">
              Rajdeep Bag believes art is not only about drawing but about
              feeling culture, emotion, rhythm, imagination, and identity.
            </p>

            <div className="mt-12 space-y-6">
              {[
                'Creative Illustration Mentor',
                'Traditional Bengali Art Specialist',
                'Children Creative Development Guide',
                'Visual Storytelling Educator',
              ].map((point, i) => (
                <div
                  key={i}
                  className="flex items-center gap-5 rounded-2xl border border-orange-800/20 p-6 bg-[#24140d]/70"
                >
                  <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center font-black text-orange-300">
                    {i + 1}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-orange-100">
                      {point}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* TESTIMONIALS */}
      {/* ===================================================== */}

      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="uppercase tracking-[0.4em] text-orange-400 text-sm">
              Student Stories
            </div>

            <h2 className="mt-5 text-6xl font-black">
              Voices Of Creativity
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-[35px] border border-orange-800/20 bg-[#24140d]/70 p-10 hover:-translate-y-3 transition-all duration-500"
              >
                <div className="text-6xl text-orange-400">“</div>

                <p className="mt-5 leading-8 text-orange-100/70">
                  This academy transformed imagination into confidence and made
                  art feel alive with colors, stories, and emotions.
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-orange-500/20"></div>

                  <div>
                    <h3 className="font-bold text-orange-200">
                      Student {i + 1}
                    </h3>
                    <p className="text-orange-100/50 text-sm">
                      Creative Learner
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* EVENTS SECTION */}
      {/* ===================================================== */}

      <section className="py-32 px-8 bg-[#1a0f0a]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between gap-10 items-end mb-20">
            <div>
              <div className="uppercase tracking-[0.4em] text-orange-400 text-sm">
                Workshops & Events
              </div>

              <h2 className="mt-5 text-6xl font-black">
                Upcoming Experiences
              </h2>
            </div>

            <button className="px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-400 text-black font-black transition-all duration-300">
              View Calendar
            </button>
          </div>

          <div className="space-y-8">
            {[
              'Terracotta Texture Workshop',
              'Folk Art Festival',
              'Children Sketching Camp',
              'Modern Bengali Illustration Event',
            ].map((event, i) => (
              <div
                key={i}
                className="grid lg:grid-cols-4 gap-10 rounded-[35px] border border-orange-800/20 bg-[#24140d]/70 p-10 items-center hover:border-orange-500/30 transition-all duration-300"
              >
                <div>
                  <div className="text-5xl font-black text-orange-300">
                    0{i + 1}
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <h3 className="text-3xl font-black text-orange-100">
                    {event}
                  </h3>

                  <p className="mt-4 text-orange-100/60 leading-8">
                    Experience artistic storytelling inspired by Bengal culture
                    and modern creativity.
                  </p>
                </div>

                <div className="flex justify-end">
                  <button className="px-8 py-4 rounded-2xl border border-orange-700/40 hover:bg-orange-500 hover:text-black transition-all duration-300 font-bold">
                    Register
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* FOOTER */}
      {/* ===================================================== */}

      <footer className="py-24 px-8 border-t border-orange-800/20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-16">
          <div>
            <h2 className="text-4xl font-black text-orange-300">
              বাস্তব রেখা
            </h2>

            <p className="mt-6 leading-8 text-orange-100/60">
              A creative Bengali art sanctuary for imagination, storytelling,
              culture, and artistic freedom.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-black mb-6 text-orange-200">
              Quick Links
            </h3>

            <div className="space-y-4 text-orange-100/60">
              <div>Home</div>
              <div>About</div>
              <div>Courses</div>
              <div>Gallery</div>
              <div>Contact</div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-black mb-6 text-orange-200">
              Programs
            </h3>

            <div className="space-y-4 text-orange-100/60">
              <div>Sketching</div>
              <div>Watercolor</div>
              <div>Folk Art</div>
              <div>Illustration</div>
              <div>Creative Design</div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-black mb-6 text-orange-200">
              Contact
            </h3>

            <div className="space-y-4 text-orange-100/60 leading-8">
              <div>Kolkata Inspired Creative Academy</div>
              <div>+91 00000 00000</div>
              <div>bastavrekhaartschool@email.com</div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-orange-800/20 flex flex-wrap justify-between gap-6 text-orange-100/40">
          <div>© 2026 Bastav Rekha Art School</div>
          <div>Designed With Bengali Artistic Soul</div>
        </div>
      </footer>
    </div>
  );
}
