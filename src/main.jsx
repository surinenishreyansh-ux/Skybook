import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { airports, airlinesList as airlines, seedFlights, getCheapestPrice } from "./data/flights.js";

const seatRows = 12;
const cols = ["A","B","C","D","E","F"];

function money(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function airport(code) {
  return airports.find(a => a.code === code) || { code, city: code, airport: "Intl Airport", country: "Global" };
}

function LoginPage({ onLogin, notify }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    if (password.length < 3) {
      setError("Password must be at least 3 characters.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(trimmedEmail);
    }, 800);
  }

  function handleCreateAccountClick() {
    notify("Demo mode: Sign in with any email to enter!");
  }

  return (
    <div className="login-page-container">
      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="login-split">
        <div className="login-hero">
          <div className="eyebrow">
            <span></span> TRAVEL, REIMAGINED
          </div>
          <h1>
            Your next<br />
            <em>great escape.</em>
          </h1>
          <p>
            Search smarter, choose your seat and keep every journey in one beautiful place.
          </p>

          <div className="login-route-visual">
            <span className="route-code">HYD</span>
            <div className="route-line-wrap">
              <div className="route-line-dashed"></div>
              <span className="route-plane-icon">✈</span>
              <div className="route-line-dashed"></div>
            </div>
            <span className="route-code">DXB</span>
          </div>
        </div>

        <div className="login-card-wrap">
          <div className="login-card">
            <div className="login-card-header">
              <span className="kicker">WELCOME BACK</span>
              <h2>Sign in to fly.</h2>
              <p>Access your saved trips and continue booking.</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              {error && (
                <div className="login-error-banner" role="alert">
                  <span>⚠️</span> {error}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="login-email">EMAIL ADDRESS</label>
                <div className="input-wrapper">
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="login-password">PASSWORD</label>
                <div className="input-wrapper pw-input-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    required
                  />
                  <button
                    type="button"
                    className="pw-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                className="primary submit-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="btn-spinner"></span>
                    <span>SIGNING IN...</span>
                  </>
                ) : (
                  <span>SIGN IN →</span>
                )}
              </button>
            </form>

            <div className="login-footer-links">
              <button
                type="button"
                className="toggle-mode-btn"
                onClick={handleCreateAccountClick}
              >
                New to SkyBook? <strong>Create account</strong>
              </button>
              <span className="demo-auth-note">Demo authentication · no backend</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem("skybook-auth") === "true");
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("skybook-user-email") || "");
  const [theme, setTheme] = useState(() => localStorage.getItem("skybook-theme") || "dark");
  const [trip, setTrip] = useState("round");
  const [activeTab, setActiveTab] = useState("search");
  const [from, setFrom] = useState("HYD");
  const [to, setTo] = useState("DEL");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [cabin, setCabin] = useState("Economy");
  const [searched, setSearched] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [sort, setSort] = useState("recommended");
  const [priceMax, setPriceMax] = useState(25000);
  const [stops, setStops] = useState("all");
  const [selectedAirlines, setSelectedAirlines] = useState([]);
  const [fareType, setFareType] = useState("basic");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [passengerForm, setPassengerForm] = useState({name:"", email:"", phone:"", id:""});
  const [booking, setBooking] = useState(null);
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem("skybook-history") || "[]"));
  const [toast, setToast] = useState("");
  const [multiCities, setMultiCities] = useState([{from:"HYD", to:"DEL", date:""}]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("skybook-theme", theme);
  }, [theme]);

  function handleLogin(email) {
    localStorage.setItem("skybook-auth", "true");
    localStorage.setItem("skybook-user-email", email);
    setUserEmail(email);
    setIsAuthenticated(true);
    notify("Welcome to SkyBook!");
  }

  function handleLogout() {
    localStorage.removeItem("skybook-auth");
    localStorage.removeItem("skybook-user-email");
    setIsAuthenticated(false);
    setUserEmail("");
    notify("Signed out successfully");
  }

  const availableFlights = useMemo(() => {
    let data = seedFlights.filter(f => f.from === from && f.to === to);
    data = data.filter(f => f.price <= priceMax);
    if (stops !== "all") data = data.filter(f => stops === "nonstop" ? f.stops === 0 : f.stops > 0);
    if (selectedAirlines.length) data = data.filter(f => selectedAirlines.includes(f.airline));
    if (sort === "price") data.sort((a,b) => a.price-b.price);
    if (sort === "duration") data.sort((a,b) => parseInt(a.duration)-parseInt(b.duration));
    if (sort === "rating") data.sort((a,b) => b.rating-a.rating);
    return data;
  }, [from,to,priceMax,stops,selectedAirlines,sort]);

  function handlePopularEscapeClick(destCode) {
    setFrom("HYD");
    setTo(destCode);
    setSearched(true);
    setActiveTab("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const total = selectedFlight ? selectedFlight.fare[fareType] * passengers : 0;
  const fees = selectedFlight ? Math.round(total * 0.08) : 0;
  const grandTotal = total + fees;

  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  }

  function swapAirports() {
    setFrom(to);
    setTo(from);
    notify("Route swapped");
  }

  function runSearch(e) {
    e.preventDefault();
    if (from === to) return notify("Choose two different airports");
    setSearched(true);
    setActiveTab("results");
    window.scrollTo({top:0, behavior:"smooth"});
  }

  function chooseFlight(f) {
    setSelectedFlight(f);
    setActiveTab("fare");
    window.scrollTo({top:0, behavior:"smooth"});
  }

  function toggleSeat(seat) {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else if (selectedSeats.length < passengers) {
      setSelectedSeats([...selectedSeats, seat]);
    } else {
      notify(`Select up to ${passengers} seat${passengers > 1 ? "s" : ""}`);
    }
  }

  function toggleAirline(name) {
    setSelectedAirlines(v => v.includes(name) ? v.filter(x => x !== name) : [...v,name]);
  }

  function continueToPassenger() {
    if (!selectedFlight) return;
    setActiveTab("seats");
    window.scrollTo({top:0, behavior:"smooth"});
  }

  function continueToDetails() {
    if (selectedSeats.length !== passengers) return notify(`Please select ${passengers} seat${passengers > 1 ? "s" : ""}`);
    setActiveTab("passenger");
    window.scrollTo({top:0, behavior:"smooth"});
  }

  function confirmBooking(e) {
    e.preventDefault();
    if (!passengerForm.name || !passengerForm.email || !passengerForm.phone || !passengerForm.id) {
      return notify("Complete all passenger details");
    }
    const item = {
      ref: "SB" + Math.random().toString(36).slice(2,8).toUpperCase(),
      flight: selectedFlight,
      seats: selectedSeats,
      passenger: passengerForm,
      fareType,
      passengers,
      total: grandTotal,
      date: departDate || new Date().toISOString().slice(0,10)
    };
    const next = [item, ...history];
    setHistory(next);
    localStorage.setItem("skybook-history", JSON.stringify(next));
    setBooking(item);
    setActiveTab("confirmation");
    window.scrollTo({top:0, behavior:"smooth"});
  }

  function resetBooking() {
    setSelectedFlight(null);
    setSelectedSeats([]);
    setPassengerForm({name:"", email:"", phone:"", id:""});
    setBooking(null);
    setSearched(false);
    setActiveTab("search");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); if (isAuthenticated) setActiveTab("search"); }}>
          <span className="brand-mark">✈</span>
          <span>SKY<span>BOOK</span></span>
        </a>
        {isAuthenticated && (
          <nav>
            <button className={activeTab==="search" ? "nav-active":""} onClick={()=>setActiveTab("search")}>Search</button>
            <button className={activeTab==="history" ? "nav-active":""} onClick={()=>setActiveTab("history")}>My Trips <b>{history.length}</b></button>
          </nav>
        )}
        <div style={{ marginLeft: isAuthenticated ? "0" : "auto", display: "flex", alignItems: "center", gap: "10px" }}>
          {isAuthenticated && (
            <>
              <div className="user-badge" title={userEmail}>
                <span>👤</span>
                <span>{userEmail ? (userEmail.length > 18 ? userEmail.slice(0, 15) + "..." : userEmail) : "Flyer"}</span>
              </div>
              <button className="secondary logout-btn" onClick={handleLogout}>Sign Out</button>
            </>
          )}
          <button className="theme-btn" onClick={()=>setTheme(theme==="dark"?"light":"dark")} aria-label="Toggle theme">
            {theme==="dark" ? "☀" : "☾"}
          </button>
        </div>
      </header>

      {!isAuthenticated ? (
        <LoginPage onLogin={handleLogin} notify={notify} />
      ) : (
        <>

      {activeTab === "search" && (
        <main>
          <section className="hero">
            <div className="hero-glow glow-one"></div>
            <div className="hero-glow glow-two"></div>
            <div className="hero-content">
              <div className="eyebrow"><span></span> YOUR JOURNEY STARTS HERE</div>
              <h1>Fly farther.<br/><em>Feel lighter.</em></h1>
              <p>Compare fares, choose your perfect seat and book your next adventure in minutes.</p>
              <div className="hero-stats">
                <div><strong>8+</strong><span>Destinations</span></div>
                <div><strong>4.9/5</strong><span>Traveler rating</span></div>
                <div><strong>24/7</strong><span>Journey support</span></div>
              </div>
            </div>
            <div className="hero-plane">✈</div>
          </section>

          <SearchPanel
            trip={trip} setTrip={setTrip} from={from} setFrom={setFrom} to={to} setTo={setTo}
            swapAirports={swapAirports} departDate={departDate} setDepartDate={setDepartDate}
            returnDate={returnDate} setReturnDate={setReturnDate} passengers={passengers}
            setPassengers={setPassengers} cabin={cabin} setCabin={setCabin} onSearch={runSearch}
            multiCities={multiCities} setMultiCities={setMultiCities} activeTab={activeTab} setActiveTab={setActiveTab}
          />

          <section className="destination-section">
            <div className="section-head"><div><span className="kicker">CURATED FOR YOU</span><h2>Popular escapes</h2></div><span>Handpicked routes</span></div>
            <div className="dest-grid">
              {[
                ["DXB","Dubai","DESERT / CITY"],
                ["SIN","Singapore","CITY / ISLAND"],
                ["LHR","London","HISTORY / CULTURE"],
                ["BOM","Mumbai","COAST / NIGHTLIFE"],
                ["BKK","Bangkok","TROPICAL / FOOD"],
                ["KUL","Kuala Lumpur","SKYLINE / CULTURE"],
                ["AUH","Abu Dhabi","LUXURY / ARABIAN"],
                ["DOH","Doha","COASTAL / OASIS"]
              ].map(([code,city,label]) => {
                const minPrice = getCheapestPrice("HYD", code);
                const priceText = minPrice ? `From ${money(minPrice)}` : "Explore fares";
                return (
                  <button
                    className="dest-card"
                    key={code}
                    onClick={() => handlePopularEscapeClick(code)}
                    aria-label={`Search flights from Hyderabad to ${city}, ${priceText}`}
                  >
                    <div className={`dest-art art-${code}`}></div>
                    <div className="dest-overlay">
                      <span>{label}</span>
                      <strong>{city}</strong>
                      <small>{priceText}</small>
                      <span className="dest-explore-btn">EXPLORE →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {activeTab === "results" && (
        <ResultsPage
          from={from} to={to} departDate={departDate} passengers={passengers}
          flights={availableFlights} sort={sort} setSort={setSort} priceMax={priceMax}
          setPriceMax={setPriceMax} stops={stops} setStops={setStops}
          selectedAirlines={selectedAirlines} toggleAirline={toggleAirline}
          chooseFlight={chooseFlight} onBack={()=>setActiveTab("search")}
          runSearch={runSearch}
        />
      )}

      {activeTab === "fare" && selectedFlight && (
        <FarePage flight={selectedFlight} fareType={fareType} setFareType={setFareType}
          passengers={passengers} onContinue={continueToPassenger} onBack={()=>setActiveTab("results")} />
      )}

      {activeTab === "seats" && selectedFlight && (
        <SeatPage flight={selectedFlight} selectedSeats={selectedSeats} toggleSeat={toggleSeat}
          passengers={passengers} onContinue={continueToDetails} onBack={()=>setActiveTab("fare")} />
      )}

      {activeTab === "passenger" && selectedFlight && (
        <PassengerPage form={passengerForm} setForm={setPassengerForm} flight={selectedFlight}
          seats={selectedSeats} fareType={fareType} passengers={passengers} total={grandTotal}
          onSubmit={confirmBooking} onBack={()=>setActiveTab("seats")} />
      )}

      {activeTab === "confirmation" && booking && <Confirmation booking={booking} resetBooking={resetBooking} />}
      {activeTab === "history" && <History history={history} onBookAgain={(x)=>{setFrom(x.flight.from);setTo(x.flight.to);setSelectedFlight(null);setActiveTab("results");setSearched(true);}} />}
        </>
      )}

      {toast && <div className="toast">✓ {toast}</div>}
      <footer><span>SKYBOOK</span><span>Built for the Deploython experience</span><span>© 2026</span></footer>
    </div>
  );
}

function SearchPanel({trip,setTrip,from,setFrom,to,setTo,swapAirports,departDate,setDepartDate,returnDate,setReturnDate,passengers,setPassengers,cabin,setCabin,onSearch,multiCities,setMultiCities}) {
  const [openFrom,setOpenFrom] = useState(false);
  const [openTo,setOpenTo] = useState(false);
  return (
    <section className="search-wrap">
      <form className="search-card" onSubmit={onSearch}>
        <div className="trip-tabs">
          {["round","one","multi"].map((x,i)=><button type="button" key={x} className={trip===x?"selected":""} onClick={()=>setTrip(x)}>{["Round trip","One way","Multi-city"][i]}</button>)}
        </div>
        {trip !== "multi" ? (
          <>
            <div className="search-fields">
              <AirportField label="From" code={from} setCode={setFrom} open={openFrom} setOpen={setOpenFrom} />
              <button type="button" className="swap-btn" onClick={swapAirports}>⇄</button>
              <AirportField label="To" code={to} setCode={setTo} open={openTo} setOpen={setOpenTo} />
              <label className="field"><span>DEPARTURE</span><input type="date" value={departDate} onChange={e=>setDepartDate(e.target.value)} /><strong>{departDate ? "Selected date" : "Choose date"}</strong></label>
              {trip==="round" && <label className="field"><span>RETURN</span><input type="date" value={returnDate} onChange={e=>setReturnDate(e.target.value)} /><strong>{returnDate ? "Selected date" : "Choose date"}</strong></label>}
              <PassengerPicker passengers={passengers} setPassengers={setPassengers} cabin={cabin} setCabin={setCabin} />
            </div>
            <button className="primary search-btn" type="submit">SEARCH FLIGHTS <span>→</span></button>
          </>
        ) : (
          <>
            <div className="multi-list">
              {multiCities.map((leg,i)=><div className="multi-row" key={i}>
                <strong>{i+1}</strong>
                <select value={leg.from} onChange={e=>setMultiCities(v=>v.map((x,j)=>j===i?{...x,from:e.target.value}:x))}>{airports.map(a=><option key={a.code}>{a.code}</option>)}</select>
                <span>→</span>
                <select value={leg.to} onChange={e=>setMultiCities(v=>v.map((x,j)=>j===i?{...x,to:e.target.value}:x))}>{airports.map(a=><option key={a.code}>{a.code}</option>)}</select>
                <input type="date" value={leg.date} onChange={e=>setMultiCities(v=>v.map((x,j)=>j===i?{...x,date:e.target.value}:x))}/>
                {multiCities.length>1 && <button type="button" onClick={()=>setMultiCities(v=>v.filter((_,j)=>j!==i))}>×</button>}
              </div>)}
              <button type="button" className="add-leg" onClick={()=>setMultiCities(v=>[...v,{from:"DEL",to:"BOM",date:""}])}>+ Add another flight</button>
            </div>
            <button className="primary search-btn" type="submit">SEARCH MULTI-CITY <span>→</span></button>
          </>
        )}
      </form>
      <div className="trust-row"><span>✓ Secure booking</span><span>✓ No hidden fees</span><span>✓ Instant confirmation</span><span>✓ Free changes on Flex fares</span></div>
    </section>
  );
}

function AirportField({label,code,setCode,open,setOpen}) {
  const a=airport(code);
  return <div className="airport-field">
    <span>{label.toUpperCase()}</span>
    <button type="button" onClick={()=>setOpen(!open)}><strong>{a.code}</strong><div><b>{a.city}</b><small>{a.airport}</small></div><i>⌄</i></button>
    {open && <div className="airport-menu">{airports.map(x=><button type="button" key={x.code} onClick={()=>{setCode(x.code);setOpen(false)}}><strong>{x.code}</strong><span><b>{x.city}</b><small>{x.airport} · {x.country}</small></span></button>)}</div>}
  </div>
}

function PassengerPicker({passengers,setPassengers,cabin,setCabin}) {
  const [open,setOpen]=useState(false);
  return <div className="field passenger-field"><span>TRAVELERS</span><button type="button" onClick={()=>setOpen(!open)}><strong>{passengers}</strong><small>Passenger{passengers>1?"s":""} · {cabin}</small></button>{open&&<div className="passenger-menu"><div className="counter"><span>Adults</span><div><button type="button" onClick={()=>setPassengers(Math.max(1,passengers-1))}>−</button><b>{passengers}</b><button type="button" onClick={()=>setPassengers(Math.min(6,passengers+1))}>+</button></div></div><select value={cabin} onChange={e=>setCabin(e.target.value)}><option>Economy</option><option>Premium Economy</option><option>Business</option></select></div>}</div>
}

function ResultsPage({from,to,departDate,passengers,flights,sort,setSort,priceMax,setPriceMax,stops,setStops,selectedAirlines,toggleAirline,chooseFlight,onBack}) {
  const cheapestId = useMemo(() => {
    if (!flights.length) return null;
    return [...flights].sort((a,b) => a.price - b.price)[0]?.id;
  }, [flights]);

  const fastestId = useMemo(() => {
    if (!flights.length) return null;
    return [...flights].sort((a,b) => parseInt(a.duration) - parseInt(b.duration))[0]?.id;
  }, [flights]);

  return <main className="page">
    <div className="results-head"><button className="back" onClick={onBack}>← Edit search</button><div><span className="kicker">FLIGHT RESULTS</span><h1>{airport(from).city} <em>→</em> {airport(to).city}</h1><p>{departDate || "Flexible date"} · {passengers} traveler{passengers>1?"s":""}</p></div><div className="result-meta"><strong>{flights.length}</strong><span>best matches</span></div></div>
    <div className="results-layout">
      <aside className="filters">
        <div className="filter-title"><strong>Refine results</strong><button onClick={()=>{setPriceMax(50000);setStops("all")}}>Reset</button></div>
        <label>MAX PRICE <strong>{money(priceMax)}</strong></label><input type="range" min="2000" max="60000" step="1000" value={priceMax} onChange={e=>setPriceMax(+e.target.value)}/>
        <div className="filter-group"><span>STOPS</span><button className={stops==="all"?"active":""} onClick={()=>setStops("all")}>Any stops</button><button className={stops==="nonstop"?"active":""} onClick={()=>setStops("nonstop")}>Non-stop</button><button className={stops==="one"?"active":""} onClick={()=>setStops("one")}>1 stop</button></div>
        <div className="filter-group"><span>AIRLINES</span>{airlines.map(a=><label className="check" key={a}><input type="checkbox" checked={selectedAirlines.includes(a)} onChange={()=>toggleAirline(a)}/><span>{a}</span></label>)}</div>
        <div className="filter-tip">Tip: Non-stop flights save time. Flex fares include easier changes.</div>
      </aside>
      <section className="results-list">
        <div className="sortbar"><span>Recommended flights</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="recommended">Recommended</option><option value="price">Lowest price</option><option value="duration">Shortest journey</option><option value="rating">Highest rated</option></select></div>
        {flights.map(f => (
          <FlightCard
            key={f.id}
            flight={f}
            choose={chooseFlight}
            isCheapest={f.id === cheapestId}
            isFastest={f.id === fastestId && flights.length > 1}
          />
        ))}
        {!flights.length && <div className="empty"><strong>No flights match those filters.</strong><span>Try increasing the price range or changing stops.</span></div>}
      </section>
    </div>
  </main>
}

function FlightCard({flight,choose,isCheapest,isFastest}) {
  return <article className="flight-card">
    <div className="airline">
      <span className="airline-logo">{flight.logo}</span>
      <div>
        <strong>{flight.airline}</strong>
        <small>{flight.id} · {flight.aircraft}</small>
      </div>
    </div>

    <div className="route-time">
      <strong>{flight.depart}</strong>
      <span>{flight.from}</span>
    </div>

    <div className="duration">
      <span>{flight.duration}</span>
      <i></i>
      <small>{flight.stops ? `${flight.stops} stop` : "Non-stop"}</small>
    </div>

    <div className="route-time">
      <strong>{flight.arrive}</strong>
      <span>{flight.to}</span>
    </div>

    <div className="flight-extra-info">
      <div className="flight-badges-row">
        {isCheapest && <span className="badge-cheapest">CHEAPEST</span>}
        {isFastest && <span className="badge-fastest">FASTEST</span>}
      </div>
      <span className="baggage-pill">🧳 {flight.baggage}</span>
      <span className={flight.refundable ? "refundable-badge" : "nonrefundable-badge"}>
        {flight.refundable ? "✓ Refundable" : "• Non-refundable"}
      </span>
    </div>

    <div className="fare">
      <small>from</small>
      <strong>{money(flight.price)}</strong>
      <span>★ {flight.rating}</span>
      <button className="select-btn" onClick={()=>choose(flight)} style={{marginTop:"6px"}}>SELECT <span>→</span></button>
    </div>
  </article>
}

function FarePage({flight,fareType,setFareType,passengers,onContinue,onBack}) {
  const fares = [
    ["basic", "Basic", "Best for light travelers", flight.fare.basic, [flight.baggage, "Standard seat selection", flight.refundable ? "Low fee changes" : "No free changes"]],
    ["flex", "Flex", "More freedom & peace of mind", flight.fare.flex, [flight.baggage, "Free standard seat selection", "Easy free flight changes", "Priority check-in"]],
    ["premium", "Premium", "Travel with maximum luxury", flight.fare.premium, ["Extra baggage allowance", "Priority seating & lounge access", "Fully refundable & free changes", "Priority boarding"]]
  ];
  return <main className="page narrow">
    <Progress step={1}/>
    <button className="back" onClick={onBack}>← Back to flights</button>
    <div className="selected-summary"><div><span className="airline-logo">{flight.logo}</span><div><strong>{flight.airline}</strong><span>{flight.from} → {flight.to} · {flight.depart}–{flight.arrive}</span></div></div><strong>{flight.duration}</strong></div>
    <div className="section-head"><div><span className="kicker">STEP 1 OF 4</span><h2>Choose your fare</h2></div><span>{passengers} traveler{passengers>1?"s":""}</span></div>
    <div className="fare-grid">{fares.map(([id,title,desc,price,features])=><button className={"fare-card "+(fareType===id?"chosen":"")} key={id} onClick={()=>setFareType(id)}>{id==="flex"&&<span className="popular">MOST POPULAR</span>}<span className="radio">{fareType===id?"✓":""}</span><h3>{title}</h3><p>{desc}</p><strong>{money(price)}<small>/person</small></strong><ul>{features.map(x=><li key={x}>✓ {x}</li>)}</ul></button>)}</div>
    <div className="continue-row"><span>Selected: <strong>{fareType.toUpperCase()}</strong></span><button className="primary" onClick={onContinue}>CONTINUE TO SEATS →</button></div>
  </main>
}

function Progress({step}) { return <div className="progress"><span className={step>=1?"on":""}>01 <b>Fare</b></span><i></i><span className={step>=2?"on":""}>02 <b>Seats</b></span><i></i><span className={step>=3?"on":""}>03 <b>Passenger</b></span><i></i><span className={step>=4?"on":""}>04 <b>Confirm</b></span></div> }

function SeatPage({flight,selectedSeats,toggleSeat,passengers,onContinue,onBack}) {
  return <main className="page narrow">
    <Progress step={2}/><button className="back" onClick={onBack}>← Back to fare</button>
    <div className="section-head"><div><span className="kicker">STEP 2 OF 4</span><h2>Pick your perfect seat</h2><p>{flight.airline} · {flight.aircraft} · {flight.from} → {flight.to}</p></div><span>{selectedSeats.length}/{passengers} selected</span></div>
    <div className="seat-layout">
      <div className="aircraft">
        <div className="cockpit">✦<span>FLIGHT DECK</span></div>
        <div className="seat-legend"><span><i className="seat free"></i>Available</span><span><i className="seat chosen"></i>Selected</span><span><i className="seat occupied"></i>Occupied</span></div>
        <div className="seat-grid">
          {Array.from({length:seatRows},(_,r)=><React.Fragment key={r}><span className="rownum">{r+1}</span>{cols.map((c,ci)=>{const s=`${r+1}${c}`; const occupied=[ "2B","2C","4E","5A","5B","7D","7E","9C","10F","11A"].includes(s); return <button disabled={occupied} className={"seat "+(occupied?"occupied ":"")+(selectedSeats.includes(s)?"chosen ":"")+(ci===2?"aisle-right ":"")} onClick={()=>toggleSeat(s)} key={s}>{occupied?"×":s}</button>})}</React.Fragment>)}
        </div>
      </div>
      <aside className="seat-info"><span className="kicker">YOUR SEATS</span><h3>{selectedSeats.length ? selectedSeats.join(" · ") : "Choose a seat"}</h3><p>Window seats are popular. Choose your favorite before they are gone.</p><div className="seat-perks"><span>✓ Extra legroom rows 1–2</span><span>✓ Aisle access rows C/D</span><span>✓ Window views A/F</span></div><button className="primary full" onClick={onContinue}>CONTINUE →</button></aside>
    </div>
  </main>
}

function PassengerPage({form,setForm,flight,seats,fareType,passengers,total,onSubmit,onBack}) {
  const update=k=>e=>setForm({...form,[k]:e.target.value});
  return <main className="page narrow">
    <Progress step={3}/><button className="back" onClick={onBack}>← Back to seats</button>
    <div className="booking-columns">
      <form className="passenger-form" onSubmit={onSubmit}>
        <span className="kicker">STEP 3 OF 4</span><h2>Who's flying?</h2><p className="muted">Enter the details exactly as they appear on your travel ID.</p>
        <label>FULL NAME<input required value={form.name} onChange={update("name")} placeholder="Shashwath Kumar"/></label>
        <div className="two"><label>EMAIL<input required type="email" value={form.email} onChange={update("email")} placeholder="you@example.com"/></label><label>PHONE<input required value={form.phone} onChange={update("phone")} placeholder="+91 98765 43210"/></label></div>
        <label>PASSPORT / ID NUMBER<input required value={form.id} onChange={update("id")} placeholder="A1234567"/></label>
        <div className="secure-note">⌁ Your information is stored only in this browser for this demo.</div>
        <button className="primary full" type="submit">CONFIRM & BOOK →</button>
      </form>
      <BookingSummary flight={flight} seats={seats} fareType={fareType} passengers={passengers} total={total}/>
    </div>
  </main>
}

function BookingSummary({flight,seats,fareType,passengers,total}) {
  const base=flight.fare[fareType]*passengers, fee=Math.round(base*.08);
  return <aside className="booking-summary"><span className="kicker">BOOKING SUMMARY</span><h3>{flight.airline}</h3><div className="summary-route"><strong>{flight.depart}</strong><span>{flight.from} · {flight.duration} · {flight.to}</span><strong>{flight.arrive}</strong></div><div className="summary-line"><span>Fare · {fareType}</span><strong>{money(base)}</strong></div><div className="summary-line"><span>Taxes & fees</span><strong>{money(fee)}</strong></div><div className="summary-line"><span>Seats</span><strong>{seats.join(", ")}</strong></div><hr/><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div><small>Prices shown are for {passengers} traveler{passengers>1?"s":""}.</small></aside>
}

function Confirmation({booking,resetBooking}) {
  return <main className="confirmation page">
    <div className="success-orbit"><div>✓</div></div>
    <span className="kicker">BOOKING CONFIRMED</span><h1>Your trip is <em>ready.</em></h1><p>We've saved your booking locally. Show this reference at check-in.</p>
    <div className="ticket">
      <div className="ticket-main"><div className="ticket-top"><span>SKYBOOK BOARDING PASS</span><strong>{booking.ref}</strong></div><div className="ticket-route"><div><small>FROM</small><strong>{booking.flight.from}</strong><span>{airport(booking.flight.from).city}</span></div><div className="route-dash">✈ ───── ✦</div><div><small>TO</small><strong>{booking.flight.to}</strong><span>{airport(booking.flight.to).city}</span></div></div><div className="ticket-details"><span><small>PASSENGER</small><b>{booking.passenger.name}</b></span><span><small>SEAT</small><b>{booking.seats.join(", ")}</b></span><span><small>FLIGHT</small><b>{booking.flight.id}</b></span><span><small>DATE</small><b>{booking.date}</b></span></div></div>
      <div className="ticket-stub"><span>SCAN</span><div className="barcode">▌▌▌▌▌▌ ▌▌ ▌▌▌▌ ▌▌▌</div><strong>{money(booking.total)}</strong></div>
    </div>
    <div className="confirmation-actions"><button className="primary" onClick={resetBooking}>BOOK ANOTHER TRIP</button><button className="secondary" onClick={()=>window.print()}>PRINT PASS</button></div>
  </main>
}

function History({history,onBookAgain}) {
  return <main className="page"><div className="section-head"><div><span className="kicker">LOCAL STORAGE</span><h1>My trips</h1><p>Your demo bookings stay on this device.</p></div><span>{history.length} saved</span></div>{history.length?<div className="history-list">{history.map(x=><article className="history-card" key={x.ref}><div className="history-ref"><span>{x.ref}</span><small>{x.date}</small></div><div><strong>{x.flight.from} → {x.flight.to}</strong><span>{x.flight.airline} · {x.flight.id} · Seat {x.seats.join(", ")}</span></div><strong>{money(x.total)}</strong><button className="secondary" onClick={()=>onBookAgain(x)}>BOOK AGAIN</button></article>)}</div>:<div className="empty large"><strong>No trips yet.</strong><span>Complete a booking and it will appear here.</span></div>}</main>
}

createRoot(document.getElementById("root")).render(<App />);
