interface ImageSliderProps {
  imageUrls: string[];
}

const ImageSlider: React.FC<ImageSliderProps> = ({ imageUrls }) => {
  return (
    <>
      <style jsx>{`
        @keyframes slideshow {
          ${imageUrls.map((_, index) => {
            const percentage = (100 / imageUrls.length) * index;
            const nextPercentage = (100 / imageUrls.length) * (index + 1);
            return `
              ${percentage}% { opacity: ${index === 0 ? 1 : 0}; }
              ${nextPercentage - 0.1}% { opacity: ${index === 0 ? 1 : 0}; }
              ${nextPercentage}% { opacity: 0; }
            `;
          }).join('')}
          100% { opacity: 0; }
        }

        .slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          animation: slideshow ${imageUrls.length * 4}s infinite;
          background-size: cover;
          background-position: center;
          transition: opacity 1s ease-in-out;
        }

        ${imageUrls.map((_, index) => `
          .slide:nth-child(${index + 1}) {
            animation-delay: ${index * 4}s;
          }
        `).join('')}

        .slide:first-child {
          opacity: 1;
        }
      `}</style>

      <div className="relative w-full h-[500px] overflow-hidden">
        {imageUrls.map((url, index) => (
          <div
            key={index}
            className="slide"
            style={{ backgroundImage: `url(${url})` }}
          />
        ))}
      </div>
    </>
  );
};

export default ImageSlider;