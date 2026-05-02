import Image from 'next/image';

const ConsultationCard = () => {
  return (
    <div className="relative w-full h-[280px] sm:h-[380px] md:h-[500px] lg:h-[560px]">
      {/* Red corner accents */}
      <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-[#E62600] z-10" />
      <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-[#E62600] z-10" />

      <Image
        src="/images/ConsultationImage.png"
        alt="Car Image"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-contain object-center"
        priority
      />
    </div>
  );
};

export default ConsultationCard;