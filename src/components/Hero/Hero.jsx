import Image1 from "../../assets/hero/women.png";
import Image2 from "../../assets/hero/shopping.png";
import Image3 from "../../assets/hero/sale.png";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const ImageList = [
  {
    id: 1,
    img: Image1,
    title: "Upto 50% off on all Men's Wear",
    description: "lorem His Life will forever be Changed dolor sit amet...",
  },
  {
    id: 2,
    img: Image2,
    title: "30% off on all Women's Wear",
    description: "Who's there lorem ipsum dolor sit amet...",
  },
  {
    id: 3,
    img: Image3,
    title: "70% off on all Products Sale",
    description: "consectetur adipiscing elit, sed do eiusmod...",
  },
];

const Hero = () => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  ]);

  return (
    <div className="relative overflow-hidden min-h-[550px] md:min-h-[650px] bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200">
      {/* background pattern */}
      <div className="h-[700px] w-[700px] bg-primary absolute -top-0.5 right-0 rounded-3xl rotate-45 -z-[8]"></div>

      {/* hero section */}
      <div className="container pb-8 sm:pb-0">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {ImageList.map((item) => (
              <div className="flex-[0_0_100%]" key={item.id}>
                <div className="grid grid-cols-1 sm:grid-cols-2 m-1">
                  {/* text section */}
                  <div className="flex flex-col justify-center gap-12 sm:pt-0 text-center sm:text-left sm:order-1 relative z-10">
                    <h1
                      data-aos="zoom-out"
                      data-aos-duration="500"
                      data-aos-once="true"
                      className="text-5xl sm:ml-1 sm:text-6xl lg:text-7xl font-bold"
                    >
                      {item.title}
                    </h1>
                    <p
                      data-aos="fade-up"
                      data-aos-duration="500"
                      data-aos-delay="100"
                      className="text-sm sm:ml-1"
                    >
                      {item.description}
                    </p>
                    <div
                      data-aos="fade-up"
                      data-aos-duration="500"
                      data-aos-delay="300"
                    >
                      <button className="bg-gradient-to-r sm:ml-1 from-purple-950 to-slate-900/50 hover:scale-105 duration-200 text-white py-2 px-4 rounded-full">
                        Order Now
                      </button>
                    </div>
                  </div>
                  {/* image section */}
                  <div className="order-1 sm:order-2">
                    <div
                      data-aos="zoom-in"
                      data-aos-once="true"
                      className="relative z-10"
                    >
                      <img
                        src={item.img}
                        className="w-[300px] h-[300px] sm:h-[450px] sm:w-[450px] sm:scale-105 lg:scale-125 object-contain mx-auto"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
