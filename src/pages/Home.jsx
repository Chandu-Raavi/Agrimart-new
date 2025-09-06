import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigate hook

export default function Home() {
  const navigate = useNavigate();

  // Hero slider images
  const heroImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0i8uogM5mAJh-4dsLBLP15wsSBkKms5CymA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0i8uogM5mAJh-4dsLBLP15wsSBkKms5CymA&s",
  ];

  // Gallery images
  const galleryImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmELQKENkrN1jS_eLkL9TbvAXqWIzrkkjcnw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVax1_JUvaKC8it02MXkMU3bbTYI4dtww2RA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZIDe6Fao0d5GwR6Sbcr1kUeQlZrsQbLqvAg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTFuUHyKqIcjSVALYDwjWQbeUMu6Igg0cz3w&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSh-e0CEs1IlJXhyFJ-sbI8XnHqqcMD1-d-Q&s",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Hero slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div>
      {/* Hero Section with Slider */}
      <section className="bg-green-100 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center">
          {/* Left Text */}
          <div className="flex-1">
            <h2 className="text-4xl font-extrabold text-gray-800 mb-4 leading-snug">
              Fresh Organic Products <br /> Direct From Farmers 🌾
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Experience nature’s goodness! Buy pulses, rice, vegetables, and
              more at the best price directly from our dedicated farmers.
            </p>
            <button
              onClick={() => navigate("/products")} // ✅ navigate to products page
              className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
            >
              Explore
            </button>
          </div>

          {/* Right Slider */}
          <div className="flex-1 mt-8 md:mt-0 relative overflow-hidden rounded-2xl shadow-lg">
            <img
              src={heroImages[currentSlide]}
              alt={`Slide ${currentSlide + 1}`}
              className="w-full h-80 md:h-96 object-cover transition-transform duration-1000 ease-in-out transform hover:scale-105"
            />
            {/* Slide indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {heroImages.map((_, index) => (
                <span
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    currentSlide === index ? "bg-green-600" : "bg-gray-300"
                  }`}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">
            Why Choose Organic Farming? 🌱
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Organic farming is more than just food—it’s a sustainable way of
            life. Farmers avoid harmful chemicals, instead using natural methods
            like composting, crop rotation, and biofertilizers.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "🌾 Fresh & Healthy",
                text: "Organic crops are free from pesticides and rich in nutrients.",
              },
              {
                title: "🌍 Eco-Friendly",
                text: "Protects soil fertility, saves water, and maintains biodiversity.",
              },
              {
                title: "👩‍🌾 Supporting Farmers",
                text: "Every purchase supports hardworking farmers and rural livelihoods.",
              },
            ].map((card, index) => (
              <div
                key={index}
                className="p-6 bg-green-50 rounded-xl shadow-md transform hover:scale-105 hover:shadow-2xl hover:bg-green-100 transition duration-300"
              >
                <h4 className="font-semibold text-xl text-green-700 mb-2">
                  {card.title}
                </h4>
                <p className="text-gray-600">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Farming Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Explore Our Organic Farming Practices 🚜
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl shadow-lg group"
              >
                <img
                  src={img}
                  alt={`Farming ${index + 1}`}
                  className="w-full h-48 object-cover transform transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center text-white font-semibold text-lg">
                  Organic Life 🌱
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
