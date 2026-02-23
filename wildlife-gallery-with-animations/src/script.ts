const { useState, useEffect, useRef } = React;

interface Animal {
  id: number;
  name: string;
  image: string;
  detailImage: string;
  detailBottomImage: string;
  description: string;
}

const WildlifePage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<"gallery" | "detail">("gallery");
  const [selectedImage, setSelectedImage] = useState(0);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const centerImageRef = useRef<HTMLDivElement>(null);
  const detailImageRef = useRef<HTMLImageElement>(null);
  const detailBottomImageRef = useRef<HTMLImageElement>(null);

  const animals: Animal[] = [
    {
      id: 1,
      name: "Panda",
      image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&h=500&fit=crop",
      detailImage: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&h=800&fit=crop",
      detailBottomImage: "https://images.unsplash.com/photo-1526566661780-1a67ea3c863e?w=1200&h=600&fit=crop",
      description: "The giant panda is a bear species endemic to China. Known for their distinctive black and white coloring, pandas spend most of their day eating bamboo. This gentle giant represents conservation success stories worldwide.",
    },
    {
      id: 2,
      name: "Lion",
      image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=500&fit=crop",
      detailImage: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&h=800&fit=crop",
      detailBottomImage: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=1200&h=600&fit=crop",
      description: "Known as the king of the jungle, lions are apex predators living in prides. Their majestic manes and powerful roar symbolize strength and courage. These social cats are found primarily in African savannas.",
    },
    {
      id: 3,
      name: "Horses",
      image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&h=500&fit=crop",
      detailImage: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800&h=800&fit=crop",
      detailBottomImage: "https://images.unsplash.com/photo-1594767268692-0821c6fc5dd5?w=1200&h=600&fit=crop",
      description: "Horses have been companions to humans for thousands of years. These magnificent creatures embody freedom, grace, and power. From wild mustangs to domesticated breeds, they continue to captivate our imagination.",
    },
    {
      id: 4,
      name: "Deer",
      image: "https://images.unsplash.com/photo-1551069613-1904dbdcda11?w=400&h=500&fit=crop",
      detailImage: "https://images.unsplash.com/photo-1551069613-1904dbdcda11?w=800&h=800&fit=crop",
      detailBottomImage: "https://images.unsplash.com/photo-1520034475321-cbe63696469a?w=1200&h=600&fit=crop",
      description: "Deer are elegant herbivores found across the globe. Their graceful movements and gentle nature make them symbols of natural beauty. Many species feature impressive antlers that are shed and regrown annually.",
    },
    {
      id: 5,
      name: "Turtle",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=500&fit=crop",
      detailImage: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=800&fit=crop",
      detailBottomImage: "https://images.unsplash.com/photo-1583574928108-4df9d1e3a0a8?w=1200&h=600&fit=crop",
      description: "Sea turtles are ancient mariners that have roamed the oceans for over 100 million years. These remarkable creatures navigate thousands of miles to return to their birthplace to nest. Conservation efforts are vital for their survival.",
    },
    {
      id: 6,
      name: "Owl",
      image: "https://images.unsplash.com/photo-1579170053380-58064b2dee67?w=400&h=500&fit=crop",
      detailImage: "https://images.unsplash.com/photo-1579170053380-58064b2dee67?w=800&h=800&fit=crop",
      detailBottomImage: "https://images.unsplash.com/photo-1516497396994-0a8f9ef58715?w=1200&h=600&fit=crop",
      description: "Owls are nocturnal birds of prey renowned for their wisdom in folklore. Their silent flight and keen vision make them exceptional hunters. These mysterious creatures have fascinated humans for centuries.",
    },
    {
      id: 7,
      name: "Eagle",
      image: "https://images.unsplash.com/photo-1579170053380-58064b2dee67?w=400&h=500&fit=crop",
      detailImage: "https://images.unsplash.com/photo-1598134493341-e5ef2a61eb46?w=800&h=800&fit=crop",
      detailBottomImage: "https://images.unsplash.com/photo-1552898431-7a4a6c3c8170?w=1200&h=600&fit=crop",
      description: "Eagles are powerful raptors symbolizing freedom and strength. With incredible eyesight and hunting prowess, they soar at great heights. These magnificent birds are revered across cultures worldwide.",
    },
  ];

  const handleImageClick = (index: number) => {
    setSelectedImage(index);
    gsap.to(galleryRef.current, {
      opacity: 0,
      y: -50,
      duration: 0.6,
      ease: "power3.inOut",
      onComplete: () => {
        setCurrentPage("detail");
      },
    });
  };

  const handleCenterImageClick = () => {
    handleImageClick(currentGalleryIndex);
  };

  const handleBackToGallery = () => {
    gsap.to(detailRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.6,
      ease: "power3.inOut",
      onComplete: () => {
        setCurrentPage("gallery");
      },
    });
  };

  const handlePrev = () => {
    if (currentGalleryIndex > 0) {
      gsap.to(centerImageRef.current, {
        opacity: 0,
        x: 50,
        duration: 0.3,
        onComplete: () => {
          setCurrentGalleryIndex((prev) => prev - 1);
          gsap.fromTo(
            centerImageRef.current,
            { opacity: 0, x: -50 },
            { opacity: 1, x: 0, duration: 0.3 }
          );
        },
      });
    }
  };

  const handleNext = () => {
    if (currentGalleryIndex < animals.length - 1) {
      gsap.to(centerImageRef.current, {
        opacity: 0,
        x: -50,
        duration: 0.3,
        onComplete: () => {
          setCurrentGalleryIndex((prev) => prev + 1);
          gsap.fromTo(
            centerImageRef.current,
            { opacity: 0, x: 50 },
            { opacity: 1, x: 0, duration: 0.3 }
          );
        },
      });
    }
  };

  const handleDetailNext = () => {
    if (selectedImage < animals.length - 1) {
      gsap.to([detailImageRef.current, detailBottomImageRef.current], {
        opacity: 0,
        x: -50,
        duration: 0.3,
        onComplete: () => {
          setSelectedImage((prev) => prev + 1);
          gsap.fromTo(
            [detailImageRef.current, detailBottomImageRef.current],
            { opacity: 0, x: 50 },
            { opacity: 1, x: 0, duration: 0.3 }
          );
        },
      });
    }
  };

  const handleDetailPrev = () => {
    if (selectedImage > 0) {
      gsap.to([detailImageRef.current, detailBottomImageRef.current], {
        opacity: 0,
        x: 50,
        duration: 0.3,
        onComplete: () => {
          setSelectedImage((prev) => prev - 1);
          gsap.fromTo(
            [detailImageRef.current, detailBottomImageRef.current],
            { opacity: 0, x: -50 },
            { opacity: 1, x: 0, duration: 0.3 }
          );
        },
      });
    }
  };

  useEffect(() => {
    if (currentPage === "gallery" && galleryRef.current) {
      gsap.fromTo(
        galleryRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    } else if (currentPage === "detail" && detailRef.current) {
      gsap.fromTo(
        detailRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    }
  }, [currentPage]);

  return (
    <div ref={pageRef} className="min-h-screen bg-black text-white font-mono">
      {currentPage === "gallery" ? (
        <div ref={galleryRef} className="flex flex-col h-full">
          {/* Top Section - Image Gallery */}
          <div className="flex-1 flex items-center justify-center gap-4 px-8 pt-8 overflow-hidden">
            {animals.map((animal, index) => (
              <div
                key={animal.id}
                onClick={() => handleImageClick(index)}
                className={`flex-shrink-0 cursor-pointer transition-all duration-300 hover:scale-105 ${
                  index <= 0 ? "block" : ""
                } ${index <= 1 ? "sm:block" : "hidden sm:hidden"} ${
                  index <= 2 ? "md:block" : "hidden md:hidden"
                } ${index <= 4 ? "lg:block" : "hidden lg:hidden"} ${
                  index <= 6 ? "xl:block" : "hidden"
                }`}
              >
                <img
                  src={animal.image}
                  alt={animal.name}
                  className="h-64 w-48 object-cover rounded"
                />
              </div>
            ))}
          </div>

          {/* Middle Section - Main Image with Prev/Next */}
          <div className="flex-1 flex items-center justify-center gap-8 px-8 pt-12">
            <button
              onClick={handlePrev}
              disabled={currentGalleryIndex === 0}
              className="text-xl tracking-widest hover:text-gray-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              [ PREV ]
            </button>
            <div
              ref={centerImageRef}
              onClick={handleCenterImageClick}
              className="relative cursor-pointer group"
            >
              <img
                src={animals[currentGalleryIndex].image}
                alt={animals[currentGalleryIndex].name}
                className="h-96 w-72 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center rounded-lg">
                <span className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-widest">
                  VIEW
                </span>
              </div>
            </div>
            <button
              onClick={handleNext}
              disabled={currentGalleryIndex === animals.length - 1}
              className="text-xl tracking-widest hover:text-gray-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              [ NEXT ]
            </button>
          </div>

          {/* Bottom Section - Wildlife Text */}
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div className="text-sm tracking-widest text-gray-400">TOP SHOT</div>
            <div className="text-sm tracking-widest text-gray-400">
              {`[ ${currentPage === "gallery" ? currentGalleryIndex + 1 : selectedImage + 1} ]`}
            </div>
            <h1 className="text-9xl font-bold tracking-wider">wildlife</h1>
            {/* Social Media Icons */}
            <div className="flex gap-6 mt-4">
              <div className="w-8 h-8 border border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-colors">
                f
              </div>
              <div className="w-8 h-8 border border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-colors">
                t
              </div>
              <div className="w-8 h-8 border border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-colors">
                in
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div ref={detailRef} className="min-h-screen p-8">
          <button
            onClick={handleBackToGallery}
            className="text-4xl mb-8 hover:text-gray-400 transition-colors"
          >
            ✕
          </button>

          {/* Detail Page - Single Screen Layout */}
          <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
            {/* Top Section - Images and Info */}
            <div className="flex flex-col lg:flex-row gap-8 flex-1">
              {/* Left - Main Image */}
              <div className="flex-1">
                <img
                  ref={detailImageRef}
                  src={animals[selectedImage].detailImage}
                  alt={animals[selectedImage].name}
                  className="w-full h-96 lg:h-full object-cover rounded-lg"
                />
              </div>

              {/* Right - Info and Bottom Image */}
              <div className="flex-1 flex flex-col gap-8">
                {/* Info Section */}
                <div className="bg-zinc-900 p-8 rounded-lg flex-1">
                  <div className="text-sm text-gray-400 tracking-widest mb-2">
                    [ 2025 ]
                  </div>
                  <h2 className="text-6xl font-bold mb-4">
                    {animals[selectedImage].name}
                  </h2>
                  <div className="text-sm text-gray-400 tracking-widest mb-2">
                    {selectedImage + 1}
                  </div>
                  <div className="flex gap-4 mb-6">
                    <button className="px-4 py-2 border border-white hover:bg-white hover:text-black transition-colors text-sm tracking-widest">
                      [ + ]
                    </button>
                    <button className="px-4 py-2 border border-white hover:bg-white hover:text-black transition-colors text-sm tracking-widest">
                      [ ♥ 4 ]
                    </button>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    {animals[selectedImage].description}
                  </p>
                </div>

                {/* Bottom Image */}
                <div className="flex-1">
                  <img
                    ref={detailBottomImageRef}
                    src={animals[selectedImage].detailBottomImage}
                    alt={animals[selectedImage].name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer Navigation */}
          <div className="flex justify-between items-center mt-12 max-w-7xl mx-auto">
            <div className="text-2xl tracking-widest">
              0{selectedImage + 1}/{animals.length}
            </div>
            <div className="flex gap-4">
              <button
                onClick={handleDetailPrev}
                disabled={selectedImage === 0}
                className="px-8 py-3 border border-white hover:bg-white hover:text-black transition-colors disabled:opacity-30 disabled:cursor-not-allowed tracking-widest"
              >
                PREV
              </button>
              <button
                onClick={handleDetailNext}
                disabled={selectedImage === animals.length - 1}
                className="px-8 py-3 border border-white hover:bg-white hover:text-black transition-colors disabled:opacity-30 disabled:cursor-not-allowed tracking-widest"
              >
                NEXT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<WildlifePage />);