const BrandLogo = ({ className = "" }) => {
  const name = "CHIKINIMONIE";
  
  return (
    <div className={`font-black text-2xl tracking-tighter ${className}`}>
      {name.split("").map((char, index) => (
        <span 
          key={index} 
          className={char === "I" ? "lowercase text-chiki-gold" : "uppercase text-white"}
          style={{ fontSize: char === "I" ? '0.9em' : '1em' }}
        >
          {char}
        </span>
      ))}
      <span className="text-chiki-gold">.</span>
    </div>
  );
};

export default BrandLogo;