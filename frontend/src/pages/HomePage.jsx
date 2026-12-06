import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import heroCameroon from '../assets/hero-cameroon.svg';
import corridorMap from '../assets/corridor-map.svg';
import MovingCars from '../components/layout/MovingCars'; // <-- Le bon import

export default function HomePage() {
  const { trips } = useApp();
  const navigate = useNavigate();

  const [depInput, setDepInput] = useState('Douala (Akwa / Bonabéri)');
  const [arrInput, setArrInput] = useState('Yaoundé (Mvan / Ngoa-Ekellé)');
  const [dateInput, setDateInput] = useState("Aujourd'hui");
  const [seatsSelect, setSeatsSelect] = useState('1');
  const [maxPriceFilter, setMaxPriceFilter] = useState(null);
  const [onlyHighRated, setOnlyHighRated] = useState(false);
  const [onlyInstant, setOnlyInstant] = useState(false);
  const [activeSearch, setActiveSearch] = useState(false);

  const filteredTrips = useMemo(() => {
    return trips.filter((t) => {
      if (maxPriceFilter && t.priceFcfa > maxPriceFilter) return false;
      if (onlyHighRated && t.driver.ratingAvg < 4.8) return false;
      if (onlyInstant && !t.instantBooking) return false;
      if (activeSearch) {
        const depTerm = depInput.split('(')[0].trim().toLowerCase();
        const arrTerm = arrInput.split('(')[0].trim().toLowerCase();
        if (depTerm && !t.departureCity.toLowerCase().includes(depTerm)) return false;
        if (arrTerm && !t.arrivalCity.toLowerCase().includes(arrTerm)) return false;
      }
      return true;
    });
  }, [trips, maxPriceFilter, onlyHighRated, onlyInstant, activeSearch, depInput, arrInput]);

  return (
    <div className="flex flex-col w-full">
      {/* Interactive Hero & Floating Search Interface */}
      <section className="relative w-full overflow-hidden bg-slate-dark py-space-xl lg:py-24">
        <img
          alt="Covoiturage et minibus en zone relais au Cameroun"
          className="absolute inset-0 w-full h-full object-cover object-center"
          src={heroCameroon}
        />
        
        {/* Les voitures en mouvement */}
        <MovingCars /> 

        <div className="absolute inset-0 bg-gradient-to-b from-slate-dark/70 via-slate-dark/45 to-slate-dark/80 pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-margin-mobile sm:px-margin relative z-10 flex flex-col items-center">
          {/* Tag badge */}
          <div className="inline-flex items-center gap-space-xs px-space-md py-1 bg-secondary-container/95 backdrop-blur-sm text-on-secondary-container rounded-full font-label-md text-label-md mb-space-md shadow-md">
            <span className="material-symbols-outlined text-[16px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              eco
            </span>
            <span>Covoiturage nouvelle génération au Cameroun • Fiable, humain et économique</span>
          </div>

          {/* Main Catchphrase */}
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white text-center max-w-3xl mb-space-sm drop-shadow-md">
            Voyagez partout au Cameroun, <span className="text-primary-fixed">simplement</span> et en toute sécurité.
          </h1>
          <p className="font-body-lg text-body-lg text-white/90 text-center max-w-2xl mb-space-xl drop-shadow">
            Partagez la route en toute confiance entre Douala, Yaoundé, Bafoussam, Kribi et toutes les régions. Départs garantis, badges VIP et acompte sécurisé par Mobile Money.
          </p>

          {/* Floating Multi-Criteria Search Panel */}
          <div className="w-full bg-surface-container-lowest/95 dark:bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl p-space-md lg:p-space-lg mb-space-lg border border-transparent dark:border-slate-700">
            <form
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-sm items-center"
              onSubmit={(e) => {
                e.preventDefault();
                setActiveSearch(true);
              }}
            >
              {/* Departure City */}
              <div className="lg:col-span-3 flex items-center gap-space-sm bg-surface-container-low dark:bg-slate-900 hover:bg-surface-container dark:hover:bg-slate-700/70 px-space-md py-space-sm rounded-lg transition-colors">
                <span className="material-symbols-outlined text-primary dark:text-primary-fixed text-[22px]">trip_origin</span>
                <div className="flex flex-col w-full min-w-0">
                  <label className="font-label-sm text-label-sm text-outline dark:text-slate-400 uppercase tracking-wider" htmlFor="dep-input">
                    Départ
                  </label>
                  <input
                    className="bg-transparent border-0 outline-none font-title-md text-title-md text-on-surface dark:text-white p-0 placeholder:text-outline-variant w-full"
                    id="dep-input"
                    placeholder="Douala (Akwa / Bonabéri)"
                    type="text"
                    value={depInput}
                    onChange={(e) => {
                      setDepInput(e.target.value);
                      if (activeSearch) setActiveSearch(false);
                    }}
                  />
                </div>
              </div>

              {/* Arrival City */}
              <div className="lg:col-span-3 flex items-center gap-space-sm bg-surface-container-low dark:bg-slate-900 hover:bg-surface-container dark:hover:bg-slate-700/70 px-space-md py-space-sm rounded-lg transition-colors">
                <span className="material-symbols-outlined text-alert-red text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  location_on
                </span>
                <div className="flex flex-col w-full min-w-0">
                  <label className="font-label-sm text-label-sm text-outline dark:text-slate-400 uppercase tracking-wider" htmlFor="arr-input">
                    Destination
                  </label>
                  <input
                    className="bg-transparent border-0 outline-none font-title-md text-title-md text-on-surface dark:text-white p-0 placeholder:text-outline-variant w-full"
                    id="arr-input"
                    placeholder="Yaoundé (Mvan / Ngoa-Ekellé)"
                    type="text"
                    value={arrInput}
                    onChange={(e) => {
                      setArrInput(e.target.value);
                      if (activeSearch) setActiveSearch(false);
                    }}
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="lg:col-span-2 flex items-center gap-space-sm bg-surface-container-low dark:bg-slate-900 hover:bg-surface-container dark:hover:bg-slate-700/70 px-space-md py-space-sm rounded-lg transition-colors">
                <span className="material-symbols-outlined text-secondary dark:text-primary-fixed text-[22px]">calendar_today</span>
                <div className="flex flex-col w-full min-w-0">
                  <label className="font-label-sm text-label-sm text-outline dark:text-slate-400 uppercase tracking-wider" htmlFor="date-input">
                    Date
                  </label>
                  <input
                    className="bg-transparent border-0 outline-none font-label-lg text-label-lg text-on-surface dark:text-white p-0 w-full"
                    id="date-input"
                    type="text"
                    value={dateInput}
                    onChange={(e) => setDateInput(e.target.value)}
                  />
                </div>
              </div>

              {/* Passengers count */}
              <div className="lg:col-span-2 flex items-center gap-space-sm bg-surface-container-low dark:bg-slate-900 hover:bg-surface-container dark:hover:bg-slate-700/70 px-space-md py-space-sm rounded-lg transition-colors">
                <span className="material-symbols-outlined text-secondary dark:text-primary-fixed text-[22px]">person</span>
                <div className="flex flex-col w-full min-w-0">
                  <label className="font-label-sm text-label-sm text-outline dark:text-slate-400 uppercase tracking-wider" htmlFor="seats-select">
                    Places
                  </label>
                  <select
                    className="bg-transparent border-0 outline-none font-label-lg text-label-lg text-on-surface dark:text-white p-0 cursor-pointer"
                    id="seats-select"
                    value={seatsSelect}
                    onChange={(e) => setSeatsSelect(e.target.value)}
                  >
                    <option value="1">1 passager</option>
                    <option value="2">2 passagers</option>
                    <option value="3">3 passagers</option>
                    <option value="4+">4+ passagers</option>
                  </select>
                </div>
              </div>

              {/* Search Action Button */}
              <div className="lg:col-span-2 flex h-full">
                <button
                  className="w-full h-14 bg-primary hover:bg-primary-container text-on-primary font-headline-sm text-headline-sm rounded-lg flex items-center justify-center gap-space-xs shadow-md transition-all"
                  type="submit"
                >
                  <span className="material-symbols-outlined text-[20px]">search</span>
                  <span>Rechercher</span>
                </button>
              </div>
            </form>

            {/* Dynamic Filter Chips Under Bar */}
            <div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-md mt-space-sm border-t border-slate-border/50 dark:border-slate-700">
              <div className="flex flex-wrap items-center gap-space-xs font-label-md text-label-md">
                <span className="text-on-surface-variant dark:text-slate-400 flex items-center gap-1 font-body-sm text-body-sm mr-space-xs">
                  <span className="material-symbols-outlined text-[16px]">tune</span> Filtres :
                </span>
                <button
                  onClick={() => setMaxPriceFilter(maxPriceFilter === 5000 ? null : 5000)}
                  className={`px-space-sm py-1 rounded-full flex items-center gap-1 transition-colors ${
                    maxPriceFilter === 5000
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container dark:bg-slate-700 hover:bg-surface-container-high text-slate-dark dark:text-slate-200'
                  }`}
                  type="button"
                >
                  <span>Max 5 000 FCFA</span>
                  <span className="material-symbols-outlined text-[14px]">expand_more</span>
                </button>
                <button
                  onClick={() => setActiveSearch(false)}
                  className="px-space-sm py-1 bg-surface-container dark:bg-slate-700 hover:bg-surface-container-high rounded-full text-slate-dark dark:text-slate-200 flex items-center gap-1"
                  type="button"
                >
                  <span>Tous les départs</span>
                </button>
                <button
                  onClick={() => setOnlyHighRated(!onlyHighRated)}
                  className={`px-space-sm py-1 rounded-full flex items-center gap-1 transition-colors ${
                    onlyHighRated
                      ? 'bg-vip-yellow text-slate-dark font-bold'
                      : 'bg-surface-container dark:bg-slate-700 text-slate-dark dark:text-slate-200'
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[14px] text-vip-yellow" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span>Conducteurs 4.8+</span>
                </button>
                <button
                  onClick={() => setOnlyInstant(!onlyInstant)}
                  className={`px-space-sm py-1 rounded-full flex items-center gap-1 transition-colors ${
                    onlyInstant
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-highest dark:bg-slate-700 text-primary dark:text-primary-fixed font-label-md text-label-md'
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[14px]">bolt</span>
                  <span>Réservation instantanée</span>
                </button>
              </div>
              <div className="text-on-surface-variant dark:text-slate-400 font-body-sm text-body-sm flex items-center gap-1">
                <span>Trier par :</span>
                <span className="font-label-md text-label-md text-slate-dark dark:text-white underline cursor-pointer">
                  Heure de départ ↓
                </span>
              </div>
            </div>
          </div>

          {/* Quick Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md w-full max-w-4xl text-center bg-surface-container-lowest/90 dark:bg-slate-800/90 backdrop-blur-md rounded-xl p-space-md shadow-lg border border-transparent dark:border-slate-700">
            <div className="flex flex-col items-center">
              <span className="font-headline-sm text-headline-sm text-slate-dark dark:text-white">35 000+</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">Trajets partagés au Cameroun</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-headline-sm text-headline-sm text-primary dark:text-primary-fixed">4.9 / 5</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">Avis vérifiés</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-headline-sm text-headline-sm text-slate-dark dark:text-white">Orange & MTN</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">Acompte MoMo garanti</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-headline-sm text-headline-sm text-primary dark:text-primary-fixed">0 frais cachés</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">Tarification claire</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Trips Listings Section */}
      <section className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin py-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg gap-space-sm">
          <div>
            <div className="flex items-center gap-space-xs font-label-md text-label-md text-primary dark:text-primary-fixed uppercase tracking-wide">
              <span className="w-2.5 h-2.5 rounded-full bg-primary dark:bg-primary-fixed animate-ping" />
              <span>Disponibilités en direct • Cameroun</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-slate-dark dark:text-white">
              Trajets disponibles aujourd'hui ({filteredTrips.length})
            </h2>
          </div>
          {activeSearch && (
            <button
              onClick={() => setActiveSearch(false)}
              className="font-label-lg text-label-lg text-primary dark:text-primary-fixed hover:text-primary-container flex items-center gap-1 transition-colors"
              type="button"
            >
              Réinitialiser le filtre de recherche
            </button>
          )}
        </div>

        {/* Grid of Hybrid Cards (Style A+B) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
          {filteredTrips.map((trip) => {
            const depositAmount = Math.round((trip.priceFcfa * trip.depositPercent) / 100);
            const isVip = trip.driver.subscriptionTier === 'VIP';
            return (
              <article
                key={trip.id}
                className="bg-surface-container-lowest dark:bg-slate-800 rounded-xl p-space-lg shadow-md hover:shadow-xl transition-all relative overflow-hidden flex flex-col justify-between group border border-transparent dark:border-slate-700"
              >
                {isVip && <div className="absolute top-0 left-0 right-0 h-1.5 bg-vip-yellow" />}

                <div>
                  {/* Header metadata and Price */}
                  <div className="flex items-start justify-between gap-space-sm mb-space-md">
                    <div className="flex flex-wrap items-center gap-space-xs">
                      {isVip ? (
                        <span className="px-2.5 py-1 bg-vip-yellow text-slate-dark font-label-md text-label-md rounded-full flex items-center gap-1 shadow-sm font-bold">
                          <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                            workspace_premium
                          </span>
                          {trip.badgeLabel}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-primary text-on-primary font-label-md text-label-md rounded-full flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">local_fire_department</span>
                          {trip.badgeLabel}
                        </span>
                      )}
                      <span className="px-2 py-0.5 bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm rounded-full flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">bolt</span>
                        {trip.secondaryTag}
                      </span>
                    </div>
                    <div className="text-right tabular-nums">
                      <div className="font-headline-lg text-headline-lg text-primary dark:text-primary-fixed font-bold tracking-tight">
                        {trip.priceFcfa.toLocaleString('fr-FR')} FCFA
                      </div>
                      <div className="font-label-sm text-label-sm text-on-surface-variant dark:text-slate-400">par voyageur</div>
                    </div>
                  </div>

                  {/* Trip Timeline */}
                  <div className="bg-surface-container-low dark:bg-slate-900/70 rounded-lg p-space-md mb-space-md">
                    <div className="relative pl-6 space-y-space-md before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-border dark:before:bg-slate-700">
                      <div className="relative">
                        <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-surface-container-lowest dark:bg-slate-800 border-2 border-primary flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        </div>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-title-md text-title-md text-slate-dark dark:text-white font-semibold">
                            {trip.departureTime} • {trip.departureCity}
                          </span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">
                            {trip.departurePoint}
                          </span>
                        </div>
                      </div>

                      <div className="relative">
                        <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-on-primary rounded-full" />
                        </div>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-title-md text-title-md text-slate-dark dark:text-white font-semibold">
                            {trip.arrivalTime} • {trip.arrivalCity}
                          </span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">
                            {trip.arrivalPoint}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-space-sm pt-space-xs flex flex-wrap items-center gap-space-md font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400 border-t border-slate-border/40 dark:border-slate-700">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">schedule</span> {trip.durationLabel}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">directions_car</span> {trip.vehicleLabel}
                      </span>
                    </div>
                  </div>

                  {/* Driver Profile snippet */}
                  <div className="flex flex-wrap items-center justify-between gap-2 py-space-xs mb-space-md">
                    <div className="flex items-center gap-space-sm">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container font-headline-sm flex items-center justify-center shadow-sm">
                          {trip.driver.initials}
                        </div>
                        <span
                          className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary rounded-full border-2 border-surface-container-lowest dark:border-slate-800"
                          title="Profil vérifié"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="font-title-md text-title-md text-slate-dark dark:text-white">
                            {trip.driver.fullName}
                          </span>
                          <span
                            className="material-symbols-outlined text-[18px] text-primary dark:text-primary-fixed"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                            title="Identité & Permis vérifiés"
                          >
                            verified
                          </span>
                        </div>
                        <div className="flex items-center gap-1 font-label-md text-label-md text-on-surface-variant dark:text-slate-400">
                          <span
                            className="material-symbols-outlined text-vip-yellow text-[16px]"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            star
                          </span>
                          <span className="text-slate-dark dark:text-white font-bold">{trip.driver.ratingAvg}</span>
                          <span>
                            ({trip.driver.ratingCount} avis • {trip.driver.subtitle})
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right tabular-nums">
                      <span className="inline-flex items-center px-2.5 py-1 bg-surface-container dark:bg-slate-700 rounded-full text-slate-dark dark:text-slate-200 font-label-md text-label-md font-semibold">
                        Acompte requis : {trip.depositPercent}% ({depositAmount.toLocaleString('fr-FR')} FCFA)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Actions & Seats remaining */}
                <div className="pt-space-md border-t border-slate-border/50 dark:border-slate-700 flex items-center justify-between gap-space-md">
                  <div
                    className={`flex items-center gap-space-xs font-label-md text-label-md ${
                      trip.availableSeats === 1
                        ? 'text-alert-red font-semibold'
                        : 'text-primary dark:text-primary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {trip.availableSeats === 1 ? 'warning' : 'airline_seat_recline_normal'}
                    </span>
                    <span className="font-bold">
                      {trip.availableSeats === 1
                        ? 'Dernière place disponible !'
                        : `${trip.availableSeats} places disponibles`}
                    </span>
                  </div>
                  <button
                    onClick={() => navigate(`/trajets/${trip.id}`)}
                    className="px-space-lg py-space-sm bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg rounded-lg shadow-sm transition-all flex items-center gap-1"
                    type="button"
                  >
                    <span>Réserver ce trajet</span>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Map Preview Section (Points Relais Cameroun) */}
      <section className="w-full bg-surface-container-low dark:bg-slate-900/60 py-space-xl">
        <div className="max-w-[1280px] mx-auto px-margin-mobile sm:px-margin">
          <div className="flex flex-col lg:flex-row gap-space-xl items-center">
            <div className="w-full lg:w-1/2 space-y-space-md">
              <span className="px-space-sm py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-full font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                Trajets intelligents au Cameroun
              </span>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-slate-dark dark:text-white">
                Une cartographie précise des points de rendez-vous
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-slate-300">
                Plus d'hésitation au moment du départ : chaque trajet Babana Go propose des lieux de prise en charge optimisés et sécurisés à Douala, Yaoundé et dans les grandes métropoles.
              </p>
              <div className="space-y-space-sm pt-space-xs">
                <div className="flex items-start gap-space-sm p-space-sm rounded-lg bg-surface-container-lowest dark:bg-slate-800 shadow-sm">
                  <span className="material-symbols-outlined text-primary dark:text-primary-fixed text-[24px]">pin_drop</span>
                  <div>
                    <h4 className="font-title-md text-title-md text-slate-dark dark:text-white">
                      Points relais certifiés (Douala & Yaoundé)
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">
                      Carrefour Ndokoti, Rond-point Deïdo, Gare de Mvan, Poste Centrale : arrêts sécurisés, éclairés et faciles d'accès.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-space-sm p-space-sm rounded-lg bg-surface-container-lowest dark:bg-slate-800 shadow-sm">
                  <span className="material-symbols-outlined text-primary dark:text-primary-fixed text-[24px]">near_me</span>
                  <div>
                    <h4 className="font-title-md text-title-md text-slate-dark dark:text-white">
                      Suivi GPS et contact direct
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">
                      Partagez l'avancée de votre voyage en direct avec vos proches et échangez dans le chat intégré.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="w-full h-80 lg:h-96 rounded-xl shadow-lg bg-surface-container-high overflow-hidden relative">
                <img
                  alt="Corridor Douala - Yaoundé Nationale 3"
                  className="w-full h-full object-cover"
                  src={corridorMap}
                />
                <div className="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/95 dark:bg-slate-800/95 backdrop-blur-md p-space-sm rounded-lg shadow-md flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-primary dark:text-primary-fixed text-[20px]">alt_route</span>
                    <div>
                      <div className="font-label-lg text-label-lg text-slate-dark dark:text-white">
                        Axe lourd : Douala - Yaoundé (Nationale 3)
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-400">
                        240 km • Durée moyenne : 3h30 - 4h00
                      </div>
                    </div>
                  </div>
                  <span className="font-label-md text-label-md text-primary dark:text-primary-fixed font-bold">
                    18 départs/jour
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reassuring Pillars: "Pourquoi choisir Babana Go ?" */}
      <section className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin py-space-xl">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <span className="text-primary dark:text-primary-fixed font-label-md text-label-md uppercase tracking-wider font-semibold">
            Fiabilité & Confiance
          </span>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-slate-dark dark:text-white mt-1">
            Pourquoi choisir Babana Go au Cameroun ?
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-400 mt-2">
            Nous avons repensé le voyage partagé pour en éliminer les aléas et offrir une expérience 100% sereine à chaque kilomètre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          <div className="bg-surface-container-lowest dark:bg-slate-800 p-space-lg rounded-xl shadow-md hover:shadow-lg transition-all flex flex-col items-start border border-transparent dark:border-slate-700">
            <div className="w-14 h-14 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center mb-space-md shadow-inner">
              <span className="material-symbols-outlined text-[32px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified_user
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-slate-dark dark:text-white mb-space-xs">
              Profils & Permis 100% Vérifiés
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-300 flex-grow mb-space-md">
              Chaque conducteur transmet sa CNI et son permis de conduire validés par l'équipe. Le système de Badges VIP valorise les conducteurs les plus ponctuels et bienveillants.
            </p>
            <div className="flex items-center gap-1 font-label-md text-label-md text-primary dark:text-primary-fixed">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              <span>Vérification CNI & avis récents</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest dark:bg-slate-800 p-space-lg rounded-xl shadow-md hover:shadow-lg transition-all flex flex-col items-start border border-transparent dark:border-slate-700">
            <div className="w-14 h-14 rounded-xl bg-vip-yellow/20 text-slate-dark flex items-center justify-center mb-space-md shadow-inner">
              <span className="material-symbols-outlined text-[32px] text-vip-yellow" style={{ fontVariationSettings: "'FILL' 1" }}>
                payments
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-slate-dark dark:text-white mb-space-xs">
              Acompte Orange Money & MTN MoMo
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-300 flex-grow mb-space-md">
              Versez un acompte modéré (15% à 25% en FCFA) via OM ou MoMo pour bloquer définitivement votre place. Le solde est remis au départ en toute confiance.
            </p>
            <div className="flex items-center gap-1 font-label-md text-label-md text-primary dark:text-primary-fixed">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              <span>Remboursement garanti si imprévu</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest dark:bg-slate-800 p-space-lg rounded-xl shadow-md hover:shadow-lg transition-all flex flex-col items-start border border-transparent dark:border-slate-700">
            <div className="w-14 h-14 rounded-xl bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center mb-space-md shadow-inner">
              <span className="material-symbols-outlined text-[32px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                energy_savings_leaf
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-slate-dark dark:text-white mb-space-xs">
              Éco-mobilité & Pouvoir d’achat
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-300 flex-grow mb-space-md">
              Divisez vos dépenses de carburant et de péages par 4 sur l'axe Douala-Yaoundé ou vers l'Ouest. Moins d'embouteillages et des voyages conviviaux entre Camerounais.
            </p>
            <div className="flex items-center gap-1 font-label-md text-label-md text-primary dark:text-primary-fixed">
              <span className="material-symbols-outlined text-[16px]">trending_up</span>
              <span>Jusqu'à 60 000 FCFA d'économies par mois</span>
            </div>
          </div>
        </div>
      </section>

      {/* Driver Call to Action Section */}
      <section className="w-full max-w-[1280px] mx-auto px-margin-mobile sm:px-margin py-space-xl">
        <div className="relative rounded-2xl bg-gradient-to-r from-primary-container to-primary text-on-primary p-space-xl lg:p-14 overflow-hidden shadow-xl">
          <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[260px]">local_taxi</span>
          </div>
          <div className="relative z-10 max-w-2xl space-y-space-md">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-surface-container-lowest/20 backdrop-blur-md rounded-full font-label-md text-label-md text-primary-fixed">
              <span className="material-symbols-outlined text-[16px]">currency_exchange</span>
              <span>Conducteurs réguliers ou occasionnels au Cameroun</span>
            </span>
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg font-bold leading-tight">
              Publiez votre trajet et amortissez le carburant
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary/90">
              Vous prenez la route ce week-end ou pour vos trajets professionnels entre villes ? Remplissez vos sièges vides, partagez des moments conviviaux et{' '}
              <strong>gagnez en moyenne 60 000 FCFA par mois</strong>.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md pt-space-sm">
              <Link
                className="px-space-xl py-space-md bg-surface-container-lowest text-primary hover:bg-surface-container text-center rounded-lg font-headline-sm text-headline-sm shadow-md transition-all flex items-center justify-center gap-space-xs"
                to="/conducteur"
              >
                <span className="material-symbols-outlined text-[22px]">add_circle</span>
                <span>Publier un trajet</span>
              </Link>
              <Link
                className="px-space-lg py-space-md bg-transparent text-on-primary hover:bg-surface-container-lowest/10 text-center rounded-lg font-label-lg text-label-lg transition-colors flex items-center justify-center gap-space-xs"
                to="/conducteur"
              >
                <span>Découvrir les offres VIP & Premium</span>
                <span className="material-symbols-outlined text-[18px]">east</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}