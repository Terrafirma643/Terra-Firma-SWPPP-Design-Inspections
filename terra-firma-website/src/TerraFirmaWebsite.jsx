export default function TerraFirmaWebsite() {
  const services = [
    {
      title: "SWPPP Preparation",
      desc: "Site-specific Stormwater Pollution Prevention Plans tailored to active construction projects, phasing, and field conditions.",
    },
    {
      title: "SWPPP Inspections",
      desc: "Routine and post-rain inspections with clear reporting, BMP observations, deficiency notes, and practical corrective action tracking.",
    },
    {
      title: "BMP Design & Recommendations",
      desc: "Erosion and sediment control recommendations including perimeter controls, inlet protection, stabilization measures, and site-specific BMP strategies.",
    },
    {
      title: "Permit & Compliance Support",
      desc: "Support with compliance documentation, rain event logs, corrective action records, and organized stormwater paperwork for construction teams.",
    },
  ];

  const industries = [
    "Commercial construction",
    "Civil and site development",
    "Utility and infrastructure work",
    "Municipal and public projects",
  ];

  const values = [
    {
      title: "Practical",
      text: "Recommendations built around real site conditions, not generic templates.",
    },
    {
      title: "Responsive",
      text: "Clear communication and dependable support when active sites need answers quickly.",
    },
    {
      title: "Organized",
      text: "Inspection reports, compliance records, and documentation kept structured and usable.",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Project Review",
      text: "We review your site scope, schedule, and compliance needs to understand what support is required.",
    },
    {
      step: "02",
      title: "SWPPP Strategy",
      text: "We prepare or support your SWPPP approach with practical BMP planning and documentation workflows.",
    },
    {
      step: "03",
      title: "Inspection Support",
      text: "We provide dependable inspection and reporting support to help your project stay organized and inspection-ready.",
    },
  ];

  const faqs = [
    {
      q: "What types of projects do you support?",
      a: "We support commercial, civil, utility, infrastructure, and public-facing construction projects that require practical SWPPP and stormwater compliance support.",
    },
    {
      q: "Do you provide inspection support?",
      a: "Yes. Terra Firma provides routine and post-rain inspection support with clear documentation, observations, and corrective action tracking.",
    },
    {
      q: "Do you work only in Arizona?",
      a: "Arizona is the current listed service area. This section can be expanded later if you want to show additional regions.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <nav className="mb-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAoHBwgHBgoICAkLCgoLDhgQDg0NDh0VFhEYIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCwsLDw4PHRERHTApIik3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAHkAjAMBIgACEQEDEQH/xAAbAAADAQEBAQEAAAAAAAAAAAAABQYDBAcCAf/EAEQQAAEDAgMEBQcEBAQFBQEAAAECAwQFEQASITEGE0FRImFxgRQykaGxwdHwQlJy4fAUQ2KS8SMzY3OiwtLxJENEU5PC/8QAGQEAAwEBAQAAAAAAAAAAAAAAAAECAwQF/8QAJhEBAAICAgICAgIDAQAAAAAAAAECEQMSITEEE0FRImEFMpEUMv/aAAwDAQACEQMRAD8A+6iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK3W8VLp8d1gqhh8+0jlT8OnvVeiiuCt9if2n0Le5jv7jTb+xmuraCa7kKTRzRKgdkYHBB/3RWtD4u8RWuiNe6hp1nqOn6fDPEG8iC5jhQ4yCdzYzjPPfNef0UVm6kqMdiJQnRjDmg7u0e2eJfFll4m0mDU9R0vR9W0+e0iuY9sW5Dg4wPlY89Pp+FZGq+Mb7Q/iFpVn4o0W4g1LT5Ypp7G2SeNlVhnnJOfc4rPooA6LUPi74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD0fU/i74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD0fU/i74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD0fU/i74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD0fU/i74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD0fU/i74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD0fU/i74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD0fU/i74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD0fU/i74f8ADNrqGmeJ9L0vVtNlB8m0mkihaQZGCFyAfw7f0qM/Fz4gQ6b4kj0KfRrW11oQv4dR5WJ9wxn7xH6isGiigD//2Q=="
                alt="Terra Firma logo"
                className="h-14 w-14 rounded-2xl border border-white/10 bg-white object-cover p-1 shadow-lg"
              />
              <div>
                <div className="text-2xl font-bold tracking-tight">Terra Firma SWPPP Design &amp; Inspections</div>
                <div className="text-sm text-slate-300">SWPPP • Inspections • Stormwater Compliance</div>
              </div>
            </div>
            <div className="hidden gap-6 text-sm text-slate-300 md:flex">
              <a href="#services" className="transition hover:text-white">Services</a>
              <a href="#about" className="transition hover:text-white">About</a>
              <a href="#process" className="transition hover:text-white">Process</a>
              <a href="#contact" className="transition hover:text-white">Contact</a>
            </div>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr,0.9fr]">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-200">
                Arizona SWPPP support for active job sites
              </div>
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Practical SWPPP design and inspection support that helps projects stay compliant.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Terra Firma SWPPP Design &amp; Inspections supports owners, developers, and contractors with organized stormwater documentation, dependable inspections, BMP guidance, and practical compliance support across Arizona.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">QPSWPPP Certified</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">QCIS Certified</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">Arizona Service Area</div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-2xl bg-emerald-500 px-6 py-3 text-center font-medium text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:scale-[1.01]"
                >
                  Request a Quote
                </a>
                <a
                  href="tel:4809387939"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-center font-medium text-white backdrop-blur transition hover:bg-white/10"
                >
                  Call 480-938-7939
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
              <div className="grid gap-4 sm:grid-cols-2">
                {services.map((service) => (
                  <div key={service.title} className="rounded-3xl border border-white/10 bg-slate-950/40 p-5">
                    <h3 className="text-base font-semibold">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">About Terra Firma</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Dependable stormwater support with a practical field mindset.</h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">
              Terra Firma SWPPP Design &amp; Inspections provides practical stormwater compliance support for construction sites across Arizona. Led by certified professionals with QPSWPPP and QCIS credentials, we help projects stay organized with clear plans, dependable inspections, realistic BMP recommendations, and usable documentation.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-emerald-500/10 p-8 shadow-xl">
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">Why clients choose us</div>
            <div className="mt-6 mb-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">Certifications: <span className="font-semibold">QPSWPPP</span> • <span className="font-semibold">QCIS</span></div>
            <div className="space-y-6">
              {values.map((item) => (
                <div key={item.title}>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-white/10 bg-slate-900/70">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">Services</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Support tailored to the realities of active job sites.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div key={service.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">Project types</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Built to support a range of construction environments.</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              Terra Firma can support projects that need reliable SWPPP planning, routine inspections, and compliance-minded documentation from preconstruction through closeout.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {industries.map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200 shadow-lg">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="border-y border-white/10 bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">Our process</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Simple, clear, and built for field execution.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {process.map((item) => (
              <div key={item.step} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-semibold text-emerald-300">{item.step}</div>
                <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">Frequently asked</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Questions clients may have before getting started.</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold">{faq.q}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-gradient-to-br from-emerald-950/50 to-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr,1fr]">
            <div>
              <div className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-300">Contact</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Need SWPPP design or inspection support?</h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
                Reach out to discuss your project scope, schedule, location, and compliance needs. This section is set up like a lead capture area so the site feels more like a finished business homepage.
              </p>

              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <div>
                  <div className="font-medium text-white">Phone</div>
                  <div>480-938-7939</div>
                </div>
                <div>
                  <div className="font-medium text-white">Email</div>
                  <div>terrafirmasd@gmail.com</div>
                </div>
                <div>
                  <div className="font-medium text-white">Service Area</div>
                  <div>Arizona</div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
              <div className="text-lg font-semibold">Request a Quote</div>
              <div className="mt-6 grid gap-4">
                <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Name" />
                <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Company" />
                <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Email" />
                <input className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Project Location" />
                <textarea className="min-h-32 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Tell us about your project and the support you need" />
                <button
                  type="button"
                  onClick={() => {
                    const name = document.querySelector('input[placeholder="Name"]')?.value || "";
                    const company = document.querySelector('input[placeholder="Company"]')?.value || "";
                    const email = document.querySelector('input[placeholder="Email"]')?.value || "";
                    const location = document.querySelector('input[placeholder="Project Location"]')?.value || "";
                    const details = document.querySelector('textarea')?.value || "";
                    const subject = encodeURIComponent(`Quote Request${company ? ` - ${company}` : ""}`);
                    const body = encodeURIComponent(
                      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nProject Location: ${location}\n\nProject Details:\n${details}`
                    );
                    window.location.href = `mailto:terrafirmasd@gmail.com?subject=${subject}&body=${body}`;
                  }}
                  className="rounded-2xl bg-emerald-500 px-6 py-3 text-center font-medium text-slate-950 transition hover:scale-[1.01]"
                >
                  Email Terra Firma
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
