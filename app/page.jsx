'use client';

import { useEffect, useState } from 'react';

export default function CataloguePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Load products from JSON
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
      })
      .catch(err => console.error('Error loading products:', err));
  }, []);

  // Parse dimensions to check if it has multiple options
  const parseDimensions = (dimensionsStr) => {
    if (!dimensionsStr || dimensionsStr === '—') return null;
    
    // Check if dimensions contain multiple options (separated by |)
    if (dimensionsStr.includes('|')) {
      return dimensionsStr.split('|').map(dim => dim.trim());
    }
    
    return [dimensionsStr];
  };

  // Extract quantity from dimension string if present
  const extractQuantityFromDim = (dimStr) => {
    const qtyMatch = dimStr.match(/\(Qté:\s*(\d+)\)/);
    if (qtyMatch) {
      return {
        dimension: dimStr.replace(/\(Qté:\s*\d+\)/, '').trim(),
        quantity: qtyMatch[1]
      };
    }
    return { dimension: dimStr, quantity: null };
  };

  return (
    <main className="bg-[#F5F1E8]">
      {products.map((product, index) => {
        const imageFirst = index % 2 === 0;
        const dimensionOptions = parseDimensions(product.dimensions);
        const hasDimensions = dimensionOptions !== null;
        const hasMultipleDimensions = dimensionOptions && dimensionOptions.length > 1;
        
        return (
          <section 
            key={product.id} 
            className="h-screen w-full flex items-center justify-center relative"
          >
            <div className="w-full h-full grid grid-cols-1 lg:grid-cols-2">
              {imageFirst ? (
                <>
                  {/* Image Side */}
                  <div className="relative overflow-hidden bg-[#2A2A2A] group">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      loading="lazy"
                      className="w-full h-full object-cover opacity-0 animate-[fadeIn_1.5s_ease-out_0.3s_forwards] grayscale-[20%] contrast-110 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>

                  {/* Info Side */}
                  <div 
                    className={`flex flex-col justify-center p-8 lg:p-16 xl:p-24 relative ${
                      index % 4 === 0 ? 'bg-gradient-to-br from-[#F5F1E8] to-[#E8E3D6]' :
                      index % 4 === 1 ? 'bg-gradient-to-br from-[#F9F6F0] to-[#F5F1E8]' :
                      index % 4 === 2 ? 'bg-gradient-to-br from-[#FAF8F3] to-[#F0EBE0]' :
                      'bg-gradient-to-br from-[#EBE6D9] to-[#F5F1E8]'
                    }`}
                  >
                    {/* Decorative Corners */}
                    <div className="absolute top-12 left-12 w-10 h-10 border-l border-t border-[#D4AF37] opacity-30" />
                    
                    {/* Product Number */}
                    <div className="font-cormorant text-base font-light tracking-[0.3em] text-[#D4AF37] mb-8 opacity-0 animate-[slideUp_0.8s_ease-out_0.1s_forwards]">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    
                    {/* Product Name */}
                    <h2 className="font-cormorant text-4xl lg:text-5xl xl:text-6xl font-light leading-tight text-[#2A2A2A] mb-4 tracking-wide opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]">
                      {product.name}
                    </h2>
                    
                    {/* Divider */}
                    <div className="w-20 h-px bg-[#D4AF37] my-4 opacity-0 animate-[expandWidth_0.8s_ease-out_0.4s_forwards]" />
                    
                    {/* Details */}
                    {hasDimensions && (
                      <div className="flex flex-col gap-6 mb-8 opacity-0 animate-[slideUp_0.8s_ease-out_0.5s_forwards]">
                        {hasMultipleDimensions ? (
                          <>
                            <div className="font-montserrat text-xs font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                              Options disponibles
                            </div>
                            <div className="flex flex-col gap-4">
                              {dimensionOptions.map((dimOption, idx) => {
                                const { dimension, quantity } = extractQuantityFromDim(dimOption);
                                return (
                                  <div 
                                    key={idx} 
                                    className="bg-white/40 backdrop-blur-sm p-4 rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all duration-300"
                                  >
                                    <div className="flex justify-between items-start gap-4">
                                      <div className="flex-1">
                                        <div className="font-montserrat text-sm text-[#2A2A2A] leading-relaxed">
                                          {dimension}
                                        </div>
                                      </div>
                                      {quantity && (
                                        <div className="flex flex-col items-end">
                                          <div className="font-cormorant text-2xl font-light text-[#B85C38]">
                                            {quantity}
                                          </div>
                                          <div className="font-montserrat text-[10px] uppercase tracking-wider text-[#2A2A2A] opacity-60">
                                            Qté
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col gap-2 font-montserrat">
                            <span className="font-light text-[#2A2A2A] uppercase text-xs tracking-widest">
                              Dimensions
                            </span>
                            <span className="font-normal text-[#2A2A2A] text-base lg:text-lg">
                              {dimensionOptions[0]}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Quantity */}
                    {!hasMultipleDimensions && (
                      <div className={`${hasDimensions ? 'mt-12 pt-8 border-t border-[#2A2A2A]/10' : 'mt-8'} opacity-0 animate-[slideUp_0.8s_ease-out_0.6s_forwards]`}>
                        <div className="font-montserrat text-xs font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                          Quantité disponible
                        </div>
                        <div className="font-cormorant text-4xl lg:text-5xl font-light text-[#B85C38] tracking-wide">
                          {product.quantity}
                        </div>
                      </div>
                    )}
                    
                    {/* Decorative Corner */}
                    <div className="absolute bottom-12 right-12 w-10 h-10 border-r border-b border-[#D4AF37] opacity-30" />
                  </div>
                </>
              ) : (
                <>
                  {/* Info Side */}
                  <div 
                    className={`flex flex-col justify-center p-8 lg:p-16 xl:p-24 relative ${
                      index % 4 === 0 ? 'bg-gradient-to-br from-[#F5F1E8] to-[#E8E3D6]' :
                      index % 4 === 1 ? 'bg-gradient-to-br from-[#F9F6F0] to-[#F5F1E8]' :
                      index % 4 === 2 ? 'bg-gradient-to-br from-[#FAF8F3] to-[#F0EBE0]' :
                      'bg-gradient-to-br from-[#EBE6D9] to-[#F5F1E8]'
                    }`}
                  >
                    {/* Decorative Corners */}
                    <div className="absolute top-12 left-12 w-10 h-10 border-l border-t border-[#D4AF37] opacity-30" />
                    
                    {/* Product Number */}
                    <div className="font-cormorant text-base font-light tracking-[0.3em] text-[#D4AF37] mb-8 opacity-0 animate-[slideUp_0.8s_ease-out_0.1s_forwards]">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    
                    {/* Product Name */}
                    <h2 className="font-cormorant text-4xl lg:text-5xl xl:text-6xl font-light leading-tight text-[#2A2A2A] mb-4 tracking-wide opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]">
                      {product.name}
                    </h2>
                    
                    {/* Divider */}
                    <div className="w-20 h-px bg-[#D4AF37] my-4 opacity-0 animate-[expandWidth_0.8s_ease-out_0.4s_forwards]" />
                    
                    {/* Details */}
                    {hasDimensions && (
                      <div className="flex flex-col gap-6 mb-8 opacity-0 animate-[slideUp_0.8s_ease-out_0.5s_forwards]">
                        {hasMultipleDimensions ? (
                          <>
                            <div className="font-montserrat text-xs font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                              Options disponibles
                            </div>
                            <div className="flex flex-col gap-4">
                              {dimensionOptions.map((dimOption, idx) => {
                                const { dimension, quantity } = extractQuantityFromDim(dimOption);
                                return (
                                  <div 
                                    key={idx} 
                                    className="bg-white/40 backdrop-blur-sm p-4 rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all duration-300"
                                  >
                                    <div className="flex justify-between items-start gap-4">
                                      <div className="flex-1">
                                        <div className="font-montserrat text-sm text-[#2A2A2A] leading-relaxed">
                                          {dimension}
                                        </div>
                                      </div>
                                      {quantity && (
                                        <div className="flex flex-col items-end">
                                          <div className="font-cormorant text-2xl font-light text-[#B85C38]">
                                            {quantity}
                                          </div>
                                          <div className="font-montserrat text-[10px] uppercase tracking-wider text-[#2A2A2A] opacity-60">
                                            Qté
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col gap-2 font-montserrat">
                            <span className="font-light text-[#2A2A2A] uppercase text-xs tracking-widest">
                              Dimensions
                            </span>
                            <span className="font-normal text-[#2A2A2A] text-base lg:text-lg">
                              {dimensionOptions[0]}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Quantity */}
                    {!hasMultipleDimensions && (
                      <div className={`${hasDimensions ? 'mt-12 pt-8 border-t border-[#2A2A2A]/10' : 'mt-8'} opacity-0 animate-[slideUp_0.8s_ease-out_0.6s_forwards]`}>
                        <div className="font-montserrat text-xs font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                          Quantité disponible
                        </div>
                        <div className="font-cormorant text-4xl lg:text-5xl font-light text-[#B85C38] tracking-wide">
                          {product.quantity}
                        </div>
                      </div>
                    )}
                    
                    {/* Decorative Corner */}
                    <div className="absolute bottom-12 right-12 w-10 h-10 border-r border-b border-[#D4AF37] opacity-30" />
                  </div>

                  {/* Image Side */}
                  <div className="relative overflow-hidden bg-[#2A2A2A] group">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      loading="lazy"
                      className="w-full h-full object-cover opacity-0 animate-[fadeIn_1.5s_ease-out_0.3s_forwards] grayscale-[20%] contrast-110 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                </>
              )}
            </div>
          </section>
        );
      })}

      {/* Scroll Indicator */}
      <div 
        className="fixed bottom-12 right-12 w-12 h-12 border border-[#2A2A2A] rounded-full flex items-center justify-center opacity-30 hover:opacity-70 transition-opacity cursor-pointer z-50"
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-xl animate-bounce">↓</span>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes expandWidth {
          from {
            opacity: 0;
            width: 0;
          }
          to {
            opacity: 1;
            width: 5rem;
          }
        }
      `}</style>
    </main>
  );
}