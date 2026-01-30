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

  // Check if product has detailed specifications
  const hasDetailedSpecs = (product) => {
    return product.specifications && Object.keys(product.specifications).length > 0;
  };

  // Render specifications in a clean format
  const renderSpecifications = (specs) => {
    const renderValue = (value) => {
      if (typeof value === 'object' && value !== null) {
        return (
          <div className="ml-2 mt-0.5 space-y-0.5">
            {Object.entries(value).map(([subKey, subValue]) => (
              <div key={subKey} className="text-[10px] text-[#2A2A2A]/70">
                <span className="font-medium">{subKey}:</span> {String(subValue)}
              </div>
            ))}
          </div>
        );
      }
      return <span className="text-[#2A2A2A] text-xs">{String(value)}</span>;
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {Object.entries(specs).slice(0, 8).map(([key, value]) => (
          <div 
            key={key} 
            className="bg-white/30 backdrop-blur-sm p-2 rounded-lg border border-[#D4AF37]/15 hover:border-[#D4AF37]/30 transition-all duration-300"
          >
            <div className="font-montserrat text-[9px] uppercase tracking-wider text-[#2A2A2A] opacity-60 mb-0.5">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </div>
            <div className="font-montserrat text-[10px]">
              {renderValue(value)}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <main className="bg-[#F5F1E8]">
      {products.map((product, index) => {
        const imageFirst = index % 2 === 0;
        const dimensionOptions = parseDimensions(product.dimensions);
        const hasDimensions = dimensionOptions !== null;
        const hasMultipleDimensions = dimensionOptions && dimensionOptions.length > 1;
        const hasSpecs = hasDetailedSpecs(product);
        
        return (
          <section 
            key={product.id} 
            className="min-h-screen w-full flex items-center justify-center relative"
          >
            <div className="w-full h-full min-h-screen grid grid-cols-1 lg:grid-cols-2">
              {imageFirst ? (
                <>
                  {/* Image Side */}
                  <div className="relative overflow-hidden bg-[#2A2A2A] group h-[50vh] lg:h-auto">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      loading="lazy"
                      className="w-full h-full object-cover opacity-0 animate-[fadeIn_1.5s_ease-out_0.3s_forwards] grayscale-[20%] contrast-110 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>

                  {/* Info Side */}
                  <div 
                    className={`flex flex-col justify-center p-6 lg:p-8 xl:p-10 relative min-h-[50vh] lg:min-h-0 ${
                      index % 4 === 0 ? 'bg-gradient-to-br from-[#F5F1E8] to-[#E8E3D6]' :
                      index % 4 === 1 ? 'bg-gradient-to-br from-[#F9F6F0] to-[#F5F1E8]' :
                      index % 4 === 2 ? 'bg-gradient-to-br from-[#FAF8F3] to-[#F0EBE0]' :
                      'bg-gradient-to-br from-[#EBE6D9] to-[#F5F1E8]'
                    }`}
                  >
                    {/* Decorative Corners */}
                    <div className="absolute top-6 left-6 w-8 h-8 border-l border-t border-[#D4AF37] opacity-30" />
                    
                    {/* Product Number & Category */}
                    <div className="flex items-center gap-3 mb-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.1s_forwards]">
                      <div className="font-cormorant text-sm font-light tracking-[0.3em] text-[#D4AF37]">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      {product.category && (
                        <>
                          <div className="w-px h-3 bg-[#D4AF37]/30" />
                          <div className="font-montserrat text-[10px] uppercase tracking-wider text-[#2A2A2A]/60">
                            {product.category}
                          </div>
                        </>
                      )}
                    </div>
                    
                    {/* Product Name */}
                    <h2 className={`font-cormorant ${hasSpecs ? 'text-2xl lg:text-3xl xl:text-4xl' : 'text-3xl lg:text-4xl xl:text-5xl'} font-light leading-tight text-[#2A2A2A] mb-3 tracking-wide opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]`}>
                      {product.name}
                    </h2>
                    
                    {/* Description */}
                    {product.description && (
                      <p className="font-montserrat text-xs text-[#2A2A2A]/70 leading-relaxed mb-3 opacity-0 animate-[slideUp_0.8s_ease-out_0.3s_forwards] line-clamp-2">
                        {product.description}
                      </p>
                    )}
                    
                    {/* Divider */}
                    <div className="w-16 h-px bg-[#D4AF37] my-3 opacity-0 animate-[expandWidth_0.8s_ease-out_0.4s_forwards]" />
                    
                    {/* Price (for new products) */}
                    {product.price && (
                      <div className="mb-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.45s_forwards]">
                        <div className="font-montserrat text-[10px] font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                          Prix
                        </div>
                        <div className="font-cormorant text-3xl lg:text-4xl font-light text-[#D4AF37] tracking-wide">
                          {product.price}
                        </div>
                      </div>
                    )}
                    
                    {/* Specifications Section */}
                    {hasSpecs && (
                      <div className="mb-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.5s_forwards]">
                        <div className="font-montserrat text-[10px] font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                          Spécifications Techniques
                        </div>
                        {renderSpecifications(product.specifications)}
                      </div>
                    )}

                    {/* Regular Dimensions */}
                    {hasDimensions && !hasSpecs && (
                      <div className="flex flex-col gap-4 mb-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.5s_forwards]">
                        {hasMultipleDimensions ? (
                          <>
                            <div className="font-montserrat text-[10px] font-light tracking-widest uppercase text-[#2A2A2A] mb-1">
                              Options disponibles
                            </div>
                            <div className="flex flex-col gap-2">
                              {dimensionOptions.map((dimOption, idx) => {
                                const { dimension, quantity } = extractQuantityFromDim(dimOption);
                                return (
                                  <div 
                                    key={idx} 
                                    className="bg-white/40 backdrop-blur-sm p-3 rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all duration-300"
                                  >
                                    <div className="flex justify-between items-start gap-3">
                                      <div className="flex-1">
                                        <div className="font-montserrat text-xs text-[#2A2A2A] leading-relaxed">
                                          {dimension}
                                        </div>
                                      </div>
                                      {quantity && (
                                        <div className="flex flex-col items-end">
                                          <div className="font-cormorant text-xl font-light text-[#B85C38]">
                                            {quantity}
                                          </div>
                                          <div className="font-montserrat text-[9px] uppercase tracking-wider text-[#2A2A2A] opacity-60">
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
                            <span className="font-light text-[#2A2A2A] uppercase text-[10px] tracking-widest">
                              Dimensions
                            </span>
                            <span className="font-normal text-[#2A2A2A] text-sm lg:text-base">
                              {dimensionOptions[0]}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Quantity - Only show for products WITHOUT price */}
                    {!hasMultipleDimensions && !product.price && (
                      <div className={`${hasDimensions || hasSpecs ? 'mt-4 pt-4 border-t border-[#2A2A2A]/10' : 'mt-4'} opacity-0 animate-[slideUp_0.8s_ease-out_0.6s_forwards]`}>
                        <div className="font-montserrat text-[10px] font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                          Quantité disponible
                        </div>
                        <div className={`font-cormorant ${hasSpecs ? 'text-3xl lg:text-4xl' : 'text-4xl lg:text-5xl'} font-light text-[#B85C38] tracking-wide`}>
                          {product.quantity}
                        </div>
                      </div>
                    )}
                    
                    {/* Decorative Corner */}
                    <div className="absolute bottom-6 right-6 w-8 h-8 border-r border-b border-[#D4AF37] opacity-30" />
                  </div>
                </>
              ) : (
                <>
                  {/* Info Side */}
                  <div 
                    className={`flex flex-col justify-center p-6 lg:p-8 xl:p-10 relative min-h-[50vh] lg:min-h-0 ${
                      index % 4 === 0 ? 'bg-gradient-to-br from-[#F5F1E8] to-[#E8E3D6]' :
                      index % 4 === 1 ? 'bg-gradient-to-br from-[#F9F6F0] to-[#F5F1E8]' :
                      index % 4 === 2 ? 'bg-gradient-to-br from-[#FAF8F3] to-[#F0EBE0]' :
                      'bg-gradient-to-br from-[#EBE6D9] to-[#F5F1E8]'
                    }`}
                  >
                    {/* Decorative Corners */}
                    <div className="absolute top-6 left-6 w-8 h-8 border-l border-t border-[#D4AF37] opacity-30" />
                    
                    {/* Product Number & Category */}
                    <div className="flex items-center gap-3 mb-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.1s_forwards]">
                      <div className="font-cormorant text-sm font-light tracking-[0.3em] text-[#D4AF37]">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      {product.category && (
                        <>
                          <div className="w-px h-3 bg-[#D4AF37]/30" />
                          <div className="font-montserrat text-[10px] uppercase tracking-wider text-[#2A2A2A]/60">
                            {product.category}
                          </div>
                        </>
                      )}
                    </div>
                    
                    {/* Product Name */}
                    <h2 className={`font-cormorant ${hasSpecs ? 'text-2xl lg:text-3xl xl:text-4xl' : 'text-3xl lg:text-4xl xl:text-5xl'} font-light leading-tight text-[#2A2A2A] mb-3 tracking-wide opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]`}>
                      {product.name}
                    </h2>
                    
                    {/* Description */}
                    {product.description && (
                      <p className="font-montserrat text-xs text-[#2A2A2A]/70 leading-relaxed mb-3 opacity-0 animate-[slideUp_0.8s_ease-out_0.3s_forwards] line-clamp-2">
                        {product.description}
                      </p>
                    )}
                    
                    {/* Divider */}
                    <div className="w-16 h-px bg-[#D4AF37] my-3 opacity-0 animate-[expandWidth_0.8s_ease-out_0.4s_forwards]" />
                    
                    {/* Price (for new products) */}
                    {product.price && (
                      <div className="mb-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.45s_forwards]">
                        <div className="font-montserrat text-[10px] font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                          Prix
                        </div>
                        <div className="font-cormorant text-3xl lg:text-4xl font-light text-[#D4AF37] tracking-wide">
                          {product.price}
                        </div>
                      </div>
                    )}
                    
                    {/* Specifications Section */}
                    {hasSpecs && (
                      <div className="mb-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.5s_forwards]">
                        <div className="font-montserrat text-[10px] font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                          Spécifications Techniques
                        </div>
                        {renderSpecifications(product.specifications)}
                      </div>
                    )}

                    {/* Regular Dimensions */}
                    {hasDimensions && !hasSpecs && (
                      <div className="flex flex-col gap-4 mb-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.5s_forwards]">
                        {hasMultipleDimensions ? (
                          <>
                            <div className="font-montserrat text-[10px] font-light tracking-widest uppercase text-[#2A2A2A] mb-1">
                              Options disponibles
                            </div>
                            <div className="flex flex-col gap-2">
                              {dimensionOptions.map((dimOption, idx) => {
                                const { dimension, quantity } = extractQuantityFromDim(dimOption);
                                return (
                                  <div 
                                    key={idx} 
                                    className="bg-white/40 backdrop-blur-sm p-3 rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all duration-300"
                                  >
                                    <div className="flex justify-between items-start gap-3">
                                      <div className="flex-1">
                                        <div className="font-montserrat text-xs text-[#2A2A2A] leading-relaxed">
                                          {dimension}
                                        </div>
                                      </div>
                                      {quantity && (
                                        <div className="flex flex-col items-end">
                                          <div className="font-cormorant text-xl font-light text-[#B85C38]">
                                            {quantity}
                                          </div>
                                          <div className="font-montserrat text-[9px] uppercase tracking-wider text-[#2A2A2A] opacity-60">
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
                            <span className="font-light text-[#2A2A2A] uppercase text-[10px] tracking-widest">
                              Dimensions
                            </span>
                            <span className="font-normal text-[#2A2A2A] text-sm lg:text-base">
                              {dimensionOptions[0]}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Quantity - Only show for products WITHOUT price */}
                    {!hasMultipleDimensions && !product.price && (
                      <div className={`${hasDimensions || hasSpecs ? 'mt-4 pt-4 border-t border-[#2A2A2A]/10' : 'mt-4'} opacity-0 animate-[slideUp_0.8s_ease-out_0.6s_forwards]`}>
                        <div className="font-montserrat text-[10px] font-light tracking-widest uppercase text-[#2A2A2A] mb-2">
                          Quantité disponible
                        </div>
                        <div className={`font-cormorant ${hasSpecs ? 'text-3xl lg:text-4xl' : 'text-4xl lg:text-5xl'} font-light text-[#B85C38] tracking-wide`}>
                          {product.quantity}
                        </div>
                      </div>
                    )}
                    
                    {/* Decorative Corner */}
                    <div className="absolute bottom-6 right-6 w-8 h-8 border-r border-b border-[#D4AF37] opacity-30" />
                  </div>

                  {/* Image Side */}
                  <div className="relative overflow-hidden bg-[#2A2A2A] group h-[50vh] lg:h-auto">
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
            width: 4rem;
          }
        }
      `}</style>
    </main>
  );
}