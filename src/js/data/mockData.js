/**
 * ============================================================
 * MOCK DATA GENERATOR
 * ============================================================
 * Generates realistic mock data for holidays, events, weather, etc.
 * This makes the app fully functional without requiring API keys
 */

// ==================== HOLIDAY GENERATORS ====================

const holidayTemplates = {
  universal: [
    { name: "New Year's Day", month: 1, day: 1, type: "Public" },
    { name: "International Workers' Day", month: 5, day: 1, type: "Public" },
    { name: "Christmas Day", month: 12, day: 25, type: "Public" }
  ],
  westernChristian: [
    { name: "Good Friday", month: 4, day: 18, type: "Religious" },
    { name: "Easter Monday", month: 4, day: 21, type: "Religious" },
    { name: "Christmas Eve", month: 12, day: 24, type: "Public" }
  ],
  islamic: [
    { name: "Eid al-Fitr", month: 3, day: 30, type: "Religious" },
    { name: "Eid al-Adha", month: 6, day: 6, type: "Religious" },
    { name: "Islamic New Year", month: 7, day: 27, type: "Religious" }
  ],
  independence: [
    { name: "Independence Day", month: 7, day: 4, type: "National" },
    { name: "National Day", month: 8, day: 15, type: "National" },
    { name: "Revolution Day", month: 10, day: 6, type: "National" }
  ]
};

const countrySpecificHolidays = {
  EG: [
    { name: "Coptic Christmas", month: 1, day: 7, type: "Public" },
    { name: "Revolution Day", month: 1, day: 25, type: "Public" },
    { name: "Sinai Liberation Day", month: 4, day: 25, type: "Public" },
    { name: "Revolution Day", month: 7, day: 23, type: "Public" },
    { name: "Armed Forces Day", month: 10, day: 6, type: "Public" }
  ],
  US: [
    { name: "Martin Luther King Jr. Day", month: 1, day: 20, type: "Public" },
    { name: "Presidents' Day", month: 2, day: 17, type: "Public" },
    { name: "Independence Day", month: 7, day: 4, type: "National" },
    { name: "Labor Day", month: 9, day: 1, type: "Public" },
    { name: "Thanksgiving", month: 11, day: 27, type: "Public" },
    { name: "Veterans Day", month: 11, day: 11, type: "Public" }
  ],
  GB: [
    { name: "Spring Bank Holiday", month: 5, day: 26, type: "Public" },
    { name: "Summer Bank Holiday", month: 8, day: 25, type: "Public" },
    { name: "Boxing Day", month: 12, day: 26, type: "Public" }
  ],
  FR: [
    { name: "Bastille Day", month: 7, day: 14, type: "National" },
    { name: "Armistice Day", month: 11, day: 11, type: "Public" },
    { name: "Victory Day", month: 5, day: 8, type: "National" }
  ],
  DE: [
    { name: "German Unity Day", month: 10, day: 3, type: "National" },
    { name: "Reformation Day", month: 10, day: 31, type: "Religious" }
  ],
  JP: [
    { name: "Coming of Age Day", month: 1, day: 13, type: "Public" },
    { name: "National Foundation Day", month: 2, day: 11, type: "National" },
    { name: "Respect for the Aged Day", month: 9, day: 15, type: "Public" },
    { name: "Culture Day", month: 11, day: 3, type: "Public" }
  ],
  AU: [
    { name: "Australia Day", month: 1, day: 26, type: "National" },
    { name: "Anzac Day", month: 4, day: 25, type: "National" },
    { name: "Queen's Birthday", month: 6, day: 9, type: "Public" }
  ],
  CA: [
    { name: "Canada Day", month: 7, day: 1, type: "National" },
    { name: "Victoria Day", month: 5, day: 19, type: "Public" },
    { name: "Thanksgiving", month: 10, day: 13, type: "Public" }
  ],
  IN: [
    { name: "Republic Day", month: 1, day: 26, type: "National" },
    { name: "Independence Day", month: 8, day: 15, type: "National" },
    { name: "Gandhi Jayanti", month: 10, day: 2, type: "National" },
    { name: "Diwali", month: 10, day: 24, type: "Religious" }
  ],
  MX: [
    { name: "Constitution Day", month: 2, day: 5, type: "National" },
    { name: "Independence Day", month: 9, day: 16, type: "National" },
    { name: "Revolution Day", month: 11, day: 20, type: "National" }
  ]
};

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function generateHolidays(countryCode, year) {
  const holidays = [];
  
  // Add universal holidays
  holidays.push(...holidayTemplates.universal);
  
  // Add religious holidays based on country
  if (['EG', 'AE', 'SA'].includes(countryCode)) {
    holidays.push(...holidayTemplates.islamic);
  } else {
    holidays.push(...holidayTemplates.westernChristian);
  }
  
  // Add country-specific holidays
  if (countrySpecificHolidays[countryCode]) {
    holidays.push(...countrySpecificHolidays[countryCode]);
  } else {
    // Generic holidays for countries without specific data
    holidays.push(...holidayTemplates.independence);
  }
  
  // Convert to full holiday objects with dates
  const fullHolidays = holidays.map(h => {
    const date = new Date(year, h.month - 1, h.day);
    const dayOfWeek = dayNames[date.getDay()];
    
    return {
      name: h.name,
      localName: h.name,
      date: `${year}-${String(h.month).padStart(2, '0')}-${String(h.day).padStart(2, '0')}`,
      day: h.day,
      month: monthNames[h.month - 1],
      dayOfWeek: dayOfWeek,
      type: h.type,
      year: year
    };
  });
  
  // Sort by date
  return fullHolidays.sort((a, b) => new Date(a.date) - new Date(b.date));
}

// ==================== EVENT GENERATORS ====================

const eventTemplates = [
  { name: 'Music Festival', category: 'Music', venue: 'Central Arena' },
  { name: 'Jazz Night Live', category: 'Music', venue: 'Opera House' },
  { name: 'Rock Concert', category: 'Music', venue: 'Stadium' },
  { name: 'Symphony Orchestra', category: 'Music', venue: 'Concert Hall' },
  { name: 'Football Match', category: 'Sports', venue: 'National Stadium' },
  { name: 'Basketball Game', category: 'Sports', venue: 'Sports Complex' },
  { name: 'Tennis Championship', category: 'Sports', venue: 'Tennis Center' },
  { name: 'Theatre Play', category: 'Arts', venue: 'Cultural Center' },
  { name: 'Art Exhibition', category: 'Arts', venue: 'Modern Art Museum' },
  { name: 'Food Festival', category: 'Festival', venue: 'City Square' },
  { name: 'Tech Conference', category: 'Conference', venue: 'Convention Center' },
  { name: 'Comedy Show', category: 'Entertainment', venue: 'Comedy Club' }
];

const eventImages = [
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&h=200&fit=crop'
];

export function generateEvents(city, country) {
  const events = [];
  const currentDate = new Date();
  
  // Generate 8-12 events
  const numEvents = 8 + Math.floor(Math.random() * 5);
  
  for (let i = 0; i < numEvents; i++) {
    const template = eventTemplates[i % eventTemplates.length];
    const daysAhead = 10 + Math.floor(Math.random() * 90); // Events 10-100 days ahead
    const eventDate = new Date(currentDate);
    eventDate.setDate(eventDate.getDate() + daysAhead);
    
    const hour = 18 + Math.floor(Math.random() * 5); // 6 PM to 11 PM
    const minute = Math.random() > 0.5 ? '00' : '30';
    
    events.push({
      name: `${template.name} in ${city}`,
      category: template.category,
      date: eventDate.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      time: `${hour}:${minute}`,
      dateTime: `${eventDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at ${hour}:${minute}`,
      venue: `${template.venue}, ${city}`,
      location: `${city}, ${country}`,
      image: eventImages[Math.floor(Math.random() * eventImages.length)]
    });
  }
  
  return events;
}

// ==================== WEATHER GENERATORS ====================

const weatherConditions = [
  { icon: 'fa-sun', name: 'Clear sky', temp: [20, 30] },
  { icon: 'fa-cloud-sun', name: 'Partly cloudy', temp: [15, 25] },
  { icon: 'fa-cloud', name: 'Cloudy', temp: [10, 20] },
  { icon: 'fa-cloud-rain', name: 'Light rain', temp: [8, 18] },
  { icon: 'fa-cloud-showers-heavy', name: 'Heavy rain', temp: [5, 15] }
];

export function generateWeather(city, country) {
  const today = new Date();
  const forecast = [];
  
  // Generate 7-day forecast
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    
    // Pick weather condition (more sunny days)
    const conditionIndex = Math.random() > 0.7 ? Math.floor(Math.random() * weatherConditions.length) : 0;
    const condition = weatherConditions[conditionIndex];
    
    // Generate temperature
    const [minTemp, maxTemp] = condition.temp;
    const dayHigh = minTemp + Math.floor(Math.random() * (maxTemp - minTemp));
    const dayLow = dayHigh - 5 - Math.floor(Math.random() * 8);
    
    forecast.push({
      date: date,
      dayName: i === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' }),
      dayDate: date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
      condition: condition.name,
      icon: condition.icon,
      tempHigh: dayHigh,
      tempLow: dayLow,
      precipitation: conditionIndex > 2 ? 10 + Math.floor(Math.random() * 40) : 0,
      humidity: 30 + Math.floor(Math.random() * 40),
      windSpeed: 5 + Math.floor(Math.random() * 20),
      uvIndex: Math.floor(Math.random() * 10)
    });
  }
  
  // Generate hourly forecast for today
  const hourly = [];
  const currentHour = today.getHours();
  
  for (let i = 0; i < 8; i++) {
    const hour = (currentHour + i) % 24;
    const condition = weatherConditions[Math.random() > 0.8 ? 1 : 0];
    
    hourly.push({
      time: i === 0 ? 'Now' : `${hour > 12 ? hour - 12 : hour} ${hour >= 12 ? 'PM' : 'AM'}`,
      icon: condition.icon,
      temp: forecast[0].tempHigh - Math.floor(Math.random() * 5)
    });
  }
  
  return {
    current: {
      city: city,
      country: country,
      date: today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      condition: forecast[0].condition,
      icon: forecast[0].icon,
      temp: forecast[0].tempHigh,
      feelsLike: forecast[0].tempHigh - 1,
      tempHigh: forecast[0].tempHigh,
      tempLow: forecast[0].tempLow,
      humidity: forecast[0].humidity,
      windSpeed: forecast[0].windSpeed,
      uvIndex: forecast[0].uvIndex,
      precipitation: forecast[0].precipitation
    },
    hourly: hourly,
    daily: forecast
  };
}

// ==================== SUN TIMES GENERATORS ====================

export function generateSunTimes(city, latitude = 30) {
  const today = new Date();
  
  // Calculate approximate sunrise/sunset based on latitude
  // This is simplified - real calculation is more complex
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  const seasonalOffset = Math.sin((dayOfYear / 365) * 2 * Math.PI) * 2;
  
  const sunriseHour = 6 + seasonalOffset;
  const sunsetHour = 18 - seasonalOffset;
  
  const sunriseMinute = Math.floor(Math.random() * 60);
  const sunsetMinute = Math.floor(Math.random() * 60);
  
  const dawnHour = sunriseHour - 0.5;
  const duskHour = sunsetHour + 0.5;
  
  const formatTime = (hour, minute) => {
    const h = Math.floor(hour);
    const m = Math.floor(minute);
    const period = h >= 12 ? 'PM' : 'AM';
    const displayHour = h > 12 ? h - 12 : (h === 0 ? 12 : h);
    return `${displayHour}:${String(m).padStart(2, '0')} ${period}`;
  };
  
  const dayLengthHours = sunsetHour - sunriseHour;
  const dayLengthMinutes = Math.floor(dayLengthHours * 60);
  
  return {
    city: city,
    date: today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    dayOfWeek: today.toLocaleDateString('en-US', { weekday: 'long' }),
    dawn: formatTime(dawnHour, 15),
    sunrise: formatTime(sunriseHour, sunriseMinute),
    solarNoon: formatTime(12, 3),
    sunset: formatTime(sunsetHour, sunsetMinute),
    dusk: formatTime(duskHour, 51),
    dayLength: `${Math.floor(dayLengthMinutes / 60)}h ${dayLengthMinutes % 60}m`,
    daylightPercentage: ((dayLengthHours / 24) * 100).toFixed(1),
    darknessLength: `${24 - Math.floor(dayLengthHours)}h ${60 - (dayLengthMinutes % 60)}m`
  };
}

// ==================== LONG WEEKEND CALCULATOR ====================

export function calculateLongWeekends(holidays, year) {
  const longWeekends = [];
  
  holidays.forEach((holiday, index) => {
    const date = new Date(holiday.date);
    const dayOfWeek = date.getDay();
    
    // Check if holiday creates a long weekend
    // Friday (5), Monday (1), or adjacent to weekend
    if (dayOfWeek === 5 || dayOfWeek === 1) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      
      if (dayOfWeek === 5) {
        // Friday holiday - extends to Sunday
        endDate.setDate(endDate.getDate() + 2);
      } else {
        // Monday holiday - starts from Friday
        startDate.setDate(startDate.getDate() - 3);
      }
      
      const daysCount = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      
      longWeekends.push({
        title: `Long Weekend #${longWeekends.length + 1}`,
        holiday: holiday.name,
        startDate: startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        endDate: endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        dates: `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
        daysCount: daysCount,
        duration: `${daysCount} Days`,
        info: dayOfWeek === 5 ? 
          'No extra days off needed!' : 
          'Perfect for a mini-trip!',
        requiresBridgeDay: false,
        days: generateDayBoxes(startDate, endDate)
      });
    }
  });
  
  // Limit to first 6 long weekends
  return longWeekends.slice(0, 6);
}

function generateDayBoxes(startDate, endDate) {
  const days = [];
  const current = new Date(startDate);
  
  while (current <= endDate) {
    const dayOfWeek = current.getDay();
    days.push({
      name: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dayOfWeek],
      num: current.getDate(),
      isWeekend: dayOfWeek === 0 || dayOfWeek === 6 || dayOfWeek === 5
    });
    current.setDate(current.getDate() + 1);
  }
  
  return days;
}
