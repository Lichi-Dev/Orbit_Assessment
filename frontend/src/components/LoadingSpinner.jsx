import React from "react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/loading.json";

const LoadingSpinner = ({ size = 100, message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <div style={{ width: size, height: size }}>
        <Lottie animationData={loadingAnimation} loop={true} />
      </div>
      {message && <p className="text-gray-600 text-sm mt-2">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;
