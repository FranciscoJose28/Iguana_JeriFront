"use client"

import { useEffect, useRef, useState } from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";

const testimonials = [
  {
    text: '"Comprei um biquíni e fiquei surpresa com a qualidade. O tecido é grosso, confortável e veste muito bem. A entrega chegou antes do prazo e o atendimento foi super atencioso. Com certeza vou comprar novamente"',
    name: "Ana Paula",
  },
  {
    text: '"Estava com receio de comprar pela internet, mas deu tudo certo. As peças são exatamente como nas fotos, o acabamento é excelente e a modelagem valorizou muito o corpo."',
    name: "Mayra Cavalcante",
  },
  {
    text: '"Minha experiência foi ótima do início ao fim. O pedido chegou bem embalado, o tamanho ficou perfeito e a qualidade superou minhas expectativas. Dá para perceber o cuidado da loja com os clientes. Recomendo sem medo!"',
    name: "Joana Andrade",
  },
];

const Newsletter = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const touchStartX = useRef(null);

    useEffect(() => {
        if (isPaused) return undefined;

        const interval = setInterval(() => {
            setCurrentSlide((slide) => (slide + 1) % testimonials.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [isPaused]);

    const previousSlide = () => {
        setCurrentSlide((slide) =>
            slide === 0 ? testimonials.length - 1 : slide - 1
        );
    };

    const nextSlide = () => {
        setCurrentSlide((slide) => (slide + 1) % testimonials.length);
    };

    const handleTouchStart = (event) => {
        touchStartX.current = event.touches[0].clientX;
        setIsPaused(true);
    };

    const handleTouchEnd = (event) => {
        if (touchStartX.current === null) return;

        const distance = touchStartX.current - event.changedTouches[0].clientX;
        touchStartX.current = null;

        if (Math.abs(distance) > 50) {
            distance > 0 ? nextSlide() : previousSlide();
        }

        setIsPaused(false);
    };

    return (
        <div className="flex flex-col items-center justify-center py-28 px-4 lg:px-30">
            <h2 className="text-2xl font-semibold text-slate-700 mb-10">Depoimentos</h2>

            <div
                className="relative w-full max-w-4xl overflow-hidden touch-pan-y"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={() => {
                    touchStartX.current = null;
                    setIsPaused(false);
                }}
            >
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.name}
                            className="w-full shrink-0 text-center text-slate-600"
                        >
                            <p><em>{testimonial.text}</em></p>
                            <h6 className="text-verde font-bold">{testimonial.name}</h6>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    aria-label="Depoimento anterior"
                    onClick={previousSlide}
                    className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-slate-700 shadow hover:bg-white"
                >
                    <BiChevronLeft size={24} />
                </button>
                <button
                    type="button"
                    aria-label="Próximo depoimento"
                    onClick={nextSlide}
                    className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-slate-700 shadow hover:bg-white"
                >
                    <BiChevronRight size={24} />
                </button>

                <div className="mt-6 flex justify-center gap-2">
                    {testimonials.map((testimonial, index) => (
                        <button
                            key={testimonial.name}
                            type="button"
                            aria-label={`Ir para depoimento ${index + 1}`}
                            aria-current={currentSlide === index ? "true" : undefined}
                            onClick={() => setCurrentSlide(index)}
                            className={`h-2 rounded-full transition-all ${
                                currentSlide === index
                                    ? "w-6 bg-verde"
                                    : "w-2 bg-slate-400"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
 
export default Newsletter;