import { ReactNode, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

interface PageTransitionProps {
  children: ReactNode;
}

const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState("fadeIn");

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage("fadeOut");
    }
  }, [location, displayLocation]);

  return (
    <div
      className={`${
        transitionStage === "fadeOut" 
          ? "animate-[fade-out_0.2s_ease-out_forwards,slide-out-right_0.3s_ease-out_forwards]" 
          : "animate-[fade-in_0.3s_ease-out,slide-in-right_0.4s_ease-out]"
      }`}
      onAnimationEnd={() => {
        if (transitionStage === "fadeOut") {
          setTransitionStage("fadeIn");
          setDisplayLocation(location);
        }
      }}
    >
      {displayLocation.pathname === location.pathname ? children : null}
    </div>
  );
};

export default PageTransition;
