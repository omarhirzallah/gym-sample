function App() {
  return (
    <div className="dark">
      <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-text-main overflow-x-hidden selection:bg-primary selection:text-background-dark">
        <div className="relative flex min-h-screen flex-col">
          <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-background-dark">
                  <span className="material-symbols-outlined">
                    fitness_center
                  </span>
                </div>
                <span className="text-xl font-bold tracking-tight text-white italic">
                  [GYM NAME]
                </span>
              </div>
              <nav className="hidden md:flex items-center gap-8">
                <a
                  className="text-sm font-medium text-text-main hover:text-primary transition-colors"
                  href="#"
                >
                  Home
                </a>
                <a
                  className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
                  href="#classes"
                >
                  Classes
                </a>
                <a
                  className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
                  href="#trainers"
                >
                  Trainers
                </a>
                <a
                  className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
                  href="#pricing"
                >
                  Pricing
                </a>
                <a
                  className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
                  href="#reviews"
                >
                  Reviews
                </a>
                <a
                  className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
                  href="#location"
                >
                  Location
                </a>
              </nav>
              <div className="flex items-center gap-4">
                <button className="hidden sm:flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-background-dark hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(255,195,0,0.3)]">
                  Free Trial
                </button>

                <button className="md:hidden p-2 text-text-main hover:text-primary">
                  <span className="material-symbols-outlined">menu</span>
                </button>
              </div>
            </div>
          </header>
          <main className="flex-grow">
            <section className="relative overflow-hidden pt-10 pb-20 lg:pt-20">
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent z-10"></div>
                <img
                  alt="Dark moody gym interior with warm lighting"
                  className="h-full w-full object-cover opacity-60"
                  data-alt="Dark moody gym interior with warm lighting"
                  src="/assets/hero-bg.jpg"
                />
              </div>
              <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-6 backdrop-blur-sm">
                  <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                  New Equipment Arrived
                </div>
                <h1 className="font-display italic text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl max-w-4xl mb-6">
                  Forge Your Strength in{" "}
                  <span className="text-primary relative inline-block">
                    Comfort
                    <svg
                      className="absolute -bottom-2 w-full h-3 text-primary/40"
                      preserveAspectRatio="none"
                      viewBox="0 0 100 10"
                    >
                      <path
                        d="M0 5 Q 50 10 100 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      ></path>
                    </svg>
                  </span>
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-text-muted mb-10 font-light">
                  Experience a modern gym with a warm industrial aesthetic. Join
                  a community that values grit, grind, and premium comfort.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                  <button className="flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-background-dark hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(255,195,0,0.4)] transition-all">
                    Book a Tour
                    <span className="material-symbols-outlined text-lg">
                      arrow_forward
                    </span>
                  </button>
                  <button className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition-all">
                    View Classes
                  </button>
                </div>

                <div className="mt-12 flex items-center gap-4 rounded-xl border border-accent-brown bg-surface-dark/80 backdrop-blur-md p-4">
                  <div className="flex -space-x-3">
                    <img
                      alt="Member Avatar"
                      className="h-10 w-10 rounded-full border-2 border-surface-dark object-cover"
                      data-alt="Gym member portrait"
                      src="/assets/avatar-1.jpg"
                    />
                    <img
                      alt="Member Avatar"
                      className="h-10 w-10 rounded-full border-2 border-surface-dark object-cover"
                      data-alt="Gym member portrait"
                      src="/assets/avatar-2.jpg"
                    />
                    <img
                      alt="Member Avatar"
                      className="h-10 w-10 rounded-full border-2 border-surface-dark object-cover"
                      data-alt="Gym member portrait"
                      src="/assets/avatar-3.jpg"
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <div className="flex items-center text-primary">
                      <span className="material-symbols-outlined text-lg fill-current">
                        star
                      </span>
                      <span className="material-symbols-outlined text-lg fill-current">
                        star
                      </span>
                      <span className="material-symbols-outlined text-lg fill-current">
                        star
                      </span>
                      <span className="material-symbols-outlined text-lg fill-current">
                        star
                      </span>
                      <span className="material-symbols-outlined text-lg fill-current">
                        star
                      </span>
                    </div>
                    <span className="text-sm font-medium text-white">
                      4.9/5 from 200+ Reviews
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-20 bg-background-dark">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                  <div className="max-w-xl">
                    <h2 className="text-3xl font-black italic text-white sm:text-4xl mb-4">
                      Why Choose Us
                    </h2>
                    <p className="text-text-muted">
                      We combine raw industrial energy with premium comfort to
                      create the perfect workout environment.
                    </p>
                  </div>
                  <div className="h-px bg-white/10 flex-grow md:ml-8 hidden md:block mb-4"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="group relative overflow-hidden rounded-xl border border-accent-brown bg-surface-dark p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_4px_20px_rgba(255,195,0,0.1)]">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-6xl text-primary">
                        lightbulb
                      </span>
                    </div>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent-brown/30 text-primary">
                      <span className="material-symbols-outlined">
                        lightbulb
                      </span>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">
                      Cozy Atmosphere
                    </h3>
                    <p className="text-sm text-text-muted">
                      Warm lighting, wood accents, and a space that feels like a
                      second home.
                    </p>
                  </div>

                  <div className="group relative overflow-hidden rounded-xl border border-accent-brown bg-surface-dark p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_4px_20px_rgba(255,195,0,0.1)]">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-6xl text-primary">
                        person
                      </span>
                    </div>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent-brown/30 text-primary">
                      <span className="material-symbols-outlined">person</span>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">
                      Personal Coaching
                    </h3>
                    <p className="text-sm text-text-muted">
                      Expert trainers dedicated to helping you smash your
                      fitness goals.
                    </p>
                  </div>

                  <div className="group relative overflow-hidden rounded-xl border border-accent-brown bg-surface-dark p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_4px_20px_rgba(255,195,0,0.1)]">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-6xl text-primary">
                        clean_hands
                      </span>
                    </div>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent-brown/30 text-primary">
                      <span className="material-symbols-outlined">
                        clean_hands
                      </span>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">
                      Clean Facilities
                    </h3>
                    <p className="text-sm text-text-muted">
                      Spotless equipment and luxury locker rooms cleaned hourly.
                    </p>
                  </div>

                  <div className="group relative overflow-hidden rounded-xl border border-accent-brown bg-surface-dark p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_4px_20px_rgba(255,195,0,0.1)]">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-6xl text-primary">
                        calendar_month
                      </span>
                    </div>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent-brown/30 text-primary">
                      <span className="material-symbols-outlined">
                        calendar_month
                      </span>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">
                      Flexible Plans
                    </h3>
                    <p className="text-sm text-text-muted">
                      No hidden fees. Month-to-month options available for your
                      lifestyle.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section
              className="py-20 bg-surface-dark/50 border-y border-white/5"
              id="classes"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <h2 className="text-3xl font-black italic text-white sm:text-4xl mb-4">
                    Our Classes
                  </h2>
                  <p className="text-text-muted">
                    Diverse training options tailored to every fitness level.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="group relative flex flex-col justify-end overflow-hidden rounded-xl bg-surface-dark aspect-[4/3]">
                    <img
                      alt="Strength training equipment"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60"
                      data-alt="Strength training equipment"
                      src="/assets/class-strength.jpg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
                    <div className="relative p-6">
                      <div className="mb-2 inline-flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined">
                          fitness_center
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider">
                          High Intensity
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Strength Training
                      </h3>
                      <a
                        className="inline-flex items-center text-sm font-medium text-white group-hover:text-primary transition-colors"
                        href="#"
                      >
                        View Schedule{" "}
                        <span className="material-symbols-outlined text-sm ml-1">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>

                  <div className="group relative flex flex-col justify-end overflow-hidden rounded-xl bg-surface-dark aspect-[4/3]">
                    <img
                      alt="Person doing HIIT workout"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60"
                      data-alt="Person doing HIIT workout"
                      src="/assets/class-hiit.jpg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
                    <div className="relative p-6">
                      <div className="mb-2 inline-flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined">timer</span>
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Cardio
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        HIIT
                      </h3>
                      <a
                        className="inline-flex items-center text-sm font-medium text-white group-hover:text-primary transition-colors"
                        href="#"
                      >
                        View Schedule{" "}
                        <span className="material-symbols-outlined text-sm ml-1">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>

                  <div className="group relative flex flex-col justify-end overflow-hidden rounded-xl bg-surface-dark aspect-[4/3]">
                    <img
                      alt="Yoga class"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60"
                      data-alt="Yoga class session"
                      src="/assets/class-yoga.jpg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
                    <div className="relative p-6">
                      <div className="mb-2 inline-flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined">
                          self_improvement
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Flexibility
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Yoga Flow
                      </h3>
                      <a
                        className="inline-flex items-center text-sm font-medium text-white group-hover:text-primary transition-colors"
                        href="#"
                      >
                        View Schedule{" "}
                        <span className="material-symbols-outlined text-sm ml-1">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>

                  <div className="group relative flex flex-col justify-end overflow-hidden rounded-xl bg-surface-dark aspect-[4/3]">
                    <img
                      alt="Boxing gloves"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60"
                      data-alt="Boxing gloves hanging"
                      src="/assets/class-boxing.jpg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
                    <div className="relative p-6">
                      <div className="mb-2 inline-flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined">
                          sports_mma
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Combat
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Boxing
                      </h3>
                      <a
                        className="inline-flex items-center text-sm font-medium text-white group-hover:text-primary transition-colors"
                        href="#"
                      >
                        View Schedule{" "}
                        <span className="material-symbols-outlined text-sm ml-1">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>

                  <div className="group relative flex flex-col justify-end overflow-hidden rounded-xl bg-surface-dark aspect-[4/3]">
                    <img
                      alt="Spin class bikes"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60"
                      data-alt="Stationary bikes in a row"
                      src="/assets/class-spin.jpg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
                    <div className="relative p-6">
                      <div className="mb-2 inline-flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined">
                          directions_bike
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Endurance
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Spin Cycle
                      </h3>
                      <a
                        className="inline-flex items-center text-sm font-medium text-white group-hover:text-primary transition-colors"
                        href="#"
                      >
                        View Schedule{" "}
                        <span className="material-symbols-outlined text-sm ml-1">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>

                  <div className="group relative flex flex-col justify-end overflow-hidden rounded-xl bg-surface-dark aspect-[4/3]">
                    <img
                      alt="Recovery room"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60"
                      data-alt="Massage therapy room"
                      src="/assets/class-recovery.jpg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
                    <div className="relative p-6">
                      <div className="mb-2 inline-flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined">
                          monitor_heart
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Wellness
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Recovery
                      </h3>
                      <a
                        className="inline-flex items-center text-sm font-medium text-white group-hover:text-primary transition-colors"
                        href="#"
                      >
                        View Schedule{" "}
                        <span className="material-symbols-outlined text-sm ml-1">
                          arrow_forward
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section
              className="py-20 bg-background-dark relative overflow-hidden"
              id="pricing"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                  <h2 className="text-3xl font-black italic text-white sm:text-4xl mb-4">
                    Membership Plans
                  </h2>
                  <p className="text-text-muted">
                    Choose the plan that fits your goals.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                  <div className="rounded-xl border border-white/10 bg-surface-dark p-8 flex flex-col h-full hover:border-white/20 transition-colors">
                    <h3 className="text-xl font-bold text-white mb-2">Basic</h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-black text-white">
                        $49
                      </span>
                      <span className="text-text-muted">/mo</span>
                    </div>
                    <p className="text-sm text-text-muted mb-6">
                      Essential access to gym floor and locker rooms.
                    </p>
                    <ul className="flex flex-col gap-4 mb-8 flex-1">
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          check
                        </span>
                        Gym Access
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          check
                        </span>
                        Locker Rooms
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          check
                        </span>
                        Free Wi-Fi
                      </li>
                    </ul>
                    <button className="w-full rounded-lg border border-white/20 bg-transparent py-3 text-sm font-bold text-white hover:bg-white/5 transition-colors">
                      Select Plan
                    </button>
                  </div>

                  <div className="relative rounded-xl border-2 border-primary bg-surface-dark p-8 flex flex-col h-full transform md:-translate-y-4 shadow-[0_0_30px_rgba(255,195,0,0.1)]">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-background-dark text-xs font-black uppercase tracking-widest px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Standard
                    </h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-black text-white">
                        $89
                      </span>
                      <span className="text-text-muted">/mo</span>
                    </div>
                    <p className="text-sm text-text-muted mb-6">
                      Full access including all classes and sauna.
                    </p>
                    <ul className="flex flex-col gap-4 mb-8 flex-1">
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          bolt
                        </span>
                        All Basic Features
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          bolt
                        </span>
                        Unlimited Classes
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          bolt
                        </span>
                        Sauna Access
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          bolt
                        </span>
                        1 Guest Pass/mo
                      </li>
                    </ul>
                    <button className="w-full rounded-lg bg-primary py-3 text-sm font-bold text-background-dark hover:bg-primary/90 hover:shadow-[0_0_15px_rgba(255,195,0,0.4)] transition-all">
                      Select Plan
                    </button>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-surface-dark p-8 flex flex-col h-full hover:border-white/20 transition-colors">
                    <h3 className="text-xl font-bold text-white mb-2">
                      Premium
                    </h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-black text-white">
                        $149
                      </span>
                      <span className="text-text-muted">/mo</span>
                    </div>
                    <p className="text-sm text-text-muted mb-6">
                      The ultimate experience with personal training.
                    </p>
                    <ul className="flex flex-col gap-4 mb-8 flex-1">
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          check
                        </span>
                        All Standard Features
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          check
                        </span>
                        2 Personal Training Sessions
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          check
                        </span>
                        Nutrition Planning
                      </li>
                      <li className="flex items-center gap-3 text-sm text-white">
                        <span className="material-symbols-outlined text-primary text-lg">
                          check
                        </span>
                        Unlimited Guest Passes
                      </li>
                    </ul>
                    <button className="w-full rounded-lg border border-white/20 bg-transparent py-3 text-sm font-bold text-white hover:bg-white/5 transition-colors">
                      Select Plan
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-20 bg-accent-brown/10 border-t border-white/5">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl bg-surface-dark p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row gap-12 items-center border border-accent-brown relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 pointer-events-none">
                    <svg
                      height="100%"
                      preserveAspectRatio="none"
                      viewBox="0 0 100 100"
                      width="100%"
                    >
                      <path
                        className="text-primary"
                        d="M0 100 L100 0 L100 100 Z"
                        fill="currentColor"
                      ></path>
                    </svg>
                  </div>
                  <div className="flex-1 z-10">
                    <h2 className="text-3xl font-black italic text-white sm:text-4xl mb-4">
                      Start Your Journey Today
                    </h2>
                    <p className="text-text-muted mb-8 text-lg">
                      Ready to make a change? Get in touch with us directly and
                      schedule your first session. We'll respond within minutes.
                    </p>
                    <div className="flex flex-col gap-4 text-sm text-text-muted">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">
                          check_circle
                        </span>
                        <span>No commitment consultation</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">
                          check_circle
                        </span>
                        <span>Personalized goal setting</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-[480px] z-10">
                    <form className="flex flex-col gap-4 bg-background-dark/50 p-6 rounded-xl border border-white/5 backdrop-blur-sm">
                      <div>
                        <label className="sr-only" htmlFor="name">
                          Full Name
                        </label>
                        <input
                          className="w-full rounded-lg border border-white/10 bg-surface-dark px-4 py-3 text-white placeholder-text-muted focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                          id="name"
                          placeholder="Full Name"
                          type="text"
                        />
                      </div>
                      <div>
                        <label className="sr-only" htmlFor="phone">
                          Phone Number
                        </label>
                        <input
                          className="w-full rounded-lg border border-white/10 bg-surface-dark px-4 py-3 text-white placeholder-text-muted focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                          id="phone"
                          placeholder="Phone Number"
                          type="tel"
                        />
                      </div>
                      <div>
                        <label className="sr-only" htmlFor="goal">
                          Primary Goal
                        </label>
                        <select
                          className="w-full rounded-lg border border-white/10 bg-surface-dark px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
                          id="goal"
                          defaultValue=""
                        >
                          <option className="text-text-muted" disabled value="">
                            Select Your Goal
                          </option>
                          <option value="weight_loss">Weight Loss</option>
                          <option value="muscle_gain">Muscle Gain</option>
                          <option value="endurance">Endurance</option>
                          <option value="flexibility">Flexibility</option>
                        </select>
                      </div>
                      <button
                        className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-base font-bold text-white hover:bg-[#20bd5a] transition-colors shadow-lg shadow-green-900/20"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-xl">
                          chat
                        </span>
                        Chat on WhatsApp
                      </button>
                      <p className="text-center text-xs text-text-muted mt-2">
                        We respect your privacy. No spam.
                      </p>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <footer className="border-t border-white/10 bg-background-dark pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                <div className="max-w-xs">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-background-dark">
                      <span className="material-symbols-outlined">
                        fitness_center
                      </span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white italic">
                      [GYM NAME]
                    </span>
                  </div>
                  <p className="text-sm text-text-muted">
                    Forging strength and community in a space designed for
                    comfort and grit.
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16">
                  <div className="flex flex-col gap-4">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      Company
                    </h4>
                    <a
                      className="text-sm text-text-muted hover:text-primary transition-colors"
                      href="#"
                    >
                      About
                    </a>
                    <a
                      className="text-sm text-text-muted hover:text-primary transition-colors"
                      href="#"
                    >
                      Careers
                    </a>
                    <a
                      className="text-sm text-text-muted hover:text-primary transition-colors"
                      href="#"
                    >
                      Blog
                    </a>
                  </div>
                  <div className="flex flex-col gap-4">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      Support
                    </h4>
                    <a
                      className="text-sm text-text-muted hover:text-primary transition-colors"
                      href="#"
                    >
                      Contact
                    </a>
                    <a
                      className="text-sm text-text-muted hover:text-primary transition-colors"
                      href="#"
                    >
                      FAQ
                    </a>
                    <a
                      className="text-sm text-text-muted hover:text-primary transition-colors"
                      href="#"
                    >
                      Terms
                    </a>
                  </div>
                  <div className="flex flex-col gap-4">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      Social
                    </h4>
                    <div className="flex gap-4">
                      <a
                        className="text-text-muted hover:text-primary transition-colors"
                        href="#"
                      >
                        <span className="sr-only">Instagram</span>
                        <svg
                          className="h-6 w-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                        </svg>
                      </a>
                      <a
                        className="text-text-muted hover:text-primary transition-colors"
                        href="#"
                      >
                        <span className="sr-only">Twitter</span>
                        <svg
                          className="h-6 w-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-xs text-text-muted">
                  © 2023 [GYM NAME]. All rights reserved.
                </p>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500"></span>
                  <span className="text-xs text-text-muted">
                    Systems Operational
                  </span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
