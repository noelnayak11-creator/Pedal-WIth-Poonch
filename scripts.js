const tourGrid = document.querySelector("#tour-grid");
const testimonialGrid = document.querySelector("#testimonial-grid");

const placeholderTours = [
  {
    title: "Valleys of Poonch Loop",
    price: "₹42,000",
    duration: "5 days",
    difficulty: "Moderate",
    image: "assets/tour-placeholder-1.svg",
    description:
      "A scenic loop through pine forests, orchards, and village stays.",
    highlights: ["Chai stops", "Ridge descents", "Homestays"],
  },
  {
    title: "High Lake Expedition",
    price: "₹58,000",
    duration: "7 days",
    difficulty: "Challenging",
    image: "assets/tour-placeholder-2.svg",
    description:
      "A high-altitude adventure to alpine lakes with full support.",
    highlights: ["Support van", "Camping", "Summit rides"],
  },
  {
    title: "Heritage Gravel Escape",
    price: "₹35,000",
    duration: "4 days",
    difficulty: "Easy",
    image: "assets/tour-placeholder-3.svg",
    description:
      "Relaxed gravel rides with culture, cuisine, and market visits.",
    highlights: ["Local markets", "Gravel paths", "Food tastings"],
  },
];

const placeholderTestimonials = [
  {
    name: "Rhea Kapoor",
    location: "Delhi, India",
    quote:
      "Every day felt intentional. The guides knew every climb and the meals were unreal.",
  },
  {
    name: "Samir Patel",
    location: "Mumbai, India",
    quote:
      "The team handled everything. We just focused on riding and soaking in the views.",
  },
  {
    name: "Lena Weber",
    location: "Berlin, Germany",
    quote:
      "A perfect blend of adventure and comfort. Poonch is stunning.",
  },
];

const renderTours = (tours) => {
  if (!tourGrid) return;
  tourGrid.innerHTML = tours
    .map(
      (tour) => `
      <article class="tour-card">
        <img src="${tour.image}" alt="${tour.title}" loading="lazy" />
        <div class="tour-content">
          <div class="tour-meta">
            <span class="tour-tag">${tour.difficulty}</span>
            <span>${tour.duration}</span>
            <span>From ${tour.price}</span>
          </div>
          <h3>${tour.title}</h3>
          <p>${tour.description}</p>
          <div class="tour-meta">
            ${tour.highlights.map((item) => `<span>${item}</span>`).join("")}
          </div>
        </div>
      </article>
    `
    )
    .join("");
};

const renderTestimonials = (testimonials) => {
  if (!testimonialGrid) return;
  testimonialGrid.innerHTML = testimonials
    .map(
      (testimonial) => `
      <article class="testimonial">
        <h3>${testimonial.name}</h3>
        <p>${testimonial.quote}</p>
        <span class="tour-tag">${testimonial.location}</span>
      </article>
    `
    )
    .join("");
};

const fetchContent = async () => {
  try {
    const [tourResponse, testimonialResponse] = await Promise.all([
      fetch("content/tours.json"),
      fetch("content/testimonials.json"),
    ]);

    if (tourResponse.ok) {
      const tourData = await tourResponse.json();
      renderTours(tourData.tours || placeholderTours);
    } else {
      renderTours(placeholderTours);
    }

    if (testimonialResponse.ok) {
      const testimonialData = await testimonialResponse.json();
      renderTestimonials(testimonialData.testimonials || placeholderTestimonials);
    } else {
      renderTestimonials(placeholderTestimonials);
    }
  } catch (error) {
    // CMS fallback: if content files are missing or the site is viewed locally
    // without a web server, we still show placeholder data.
    renderTours(placeholderTours);
    renderTestimonials(placeholderTestimonials);
  }
};

fetchContent();
