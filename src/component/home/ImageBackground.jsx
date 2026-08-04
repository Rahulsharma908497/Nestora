import buildingImage from "../../assets/image/bg-Image.png";

const ImageBackground = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">

      {/* Background Image */}
      <img
        src={buildingImage}
        alt="Building"
        className="
          absolute inset-0
          w-full h-full
          object-cover
          object-center
          brightness-45
          contrast-110
          saturate-125
          scale-105
          transition-all
          duration-700
        "
      />

      {/* Premium Dark Overlay */}
      <div className="absolute inset-0 bg-black/35"></div>

      {/* Blue Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-[#08182f]/70 via-[#0d2342]/30 to-transparent"></div>

      {/* Bottom Fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black/30 to-transparent"></div>

    </section>
  );
};

export default ImageBackground;