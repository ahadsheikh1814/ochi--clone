import { useEffect, useState, useRef } from "react";

const Eyes = () => {
  const [leftEyePos, setLeftEyePos] = useState({ x: 0, y: 0 });
  const [rightEyePos, setRightEyePos] = useState({ x: 0, y: 0 });
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Get bounding boxes of the eyes
      const leftEyeRect = leftEyeRef.current.getBoundingClientRect();
      const rightEyeRect = rightEyeRef.current.getBoundingClientRect();

      // Calculate center of each eye
      const leftEyeCenterX = leftEyeRect.left + leftEyeRect.width / 2;
      const leftEyeCenterY = leftEyeRect.top + leftEyeRect.height / 2;
      const rightEyeCenterX = rightEyeRect.left + rightEyeRect.width / 2;
      const rightEyeCenterY = rightEyeRect.top + rightEyeRect.height / 2;

      // Max distance the pupil can move (radius of the black part minus pupil size)
      const maxDistance = (leftEyeRect.width * (2 / 3)) / 2 - 20; // Pupil is 40px (w-10, h-10), black part is 2/3 of eye

      // Calculate pupil position for left eye
      let deltaX = mouseX - leftEyeCenterX;
      let deltaY = mouseY - leftEyeCenterY;
      let distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      let angle = Math.atan2(deltaY, deltaX);
      let clampedDistance = Math.min(distance, maxDistance);
      let leftPupilX = clampedDistance * Math.cos(angle);
      let leftPupilY = clampedDistance * Math.sin(angle);

      // Calculate pupil position for right eye
      deltaX = mouseX - rightEyeCenterX;
      deltaY = mouseY - rightEyeCenterY;
      distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      angle = Math.atan2(deltaY, deltaX);
      clampedDistance = Math.min(distance, maxDistance);
      let rightPupilX = clampedDistance * Math.cos(angle);
      let rightPupilY = clampedDistance * Math.sin(angle);

      setLeftEyePos({ x: leftPupilX, y: leftPupilY });
      setRightEyePos({ x: rightPupilX, y: rightPupilY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden">
      <div data-scroll data-scroll-section data-scroll-speed="-.7" className="relative w-full h-full bg-cover bg-center bg-[url('https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg')]">
        <div className="absolute flex top-1/2 left-1/2 -translate-y-[50%] -translate-x-[50%] gap-10">
          <div className="flex justify-center items-center w-[15vw] h-[15vw] rounded-full bg-amber-50">
            <div ref={leftEyeRef} className="w-2/3 h-2/3 rounded-full bg-black relative">
              <div
                className="w-10 h-10 bg-amber-50 rounded-full absolute top-1/2 left-1/2"
                style={{
                  transform: `translate(-50%, -50%) translate(${leftEyePos.x}px, ${leftEyePos.y}px)`,
                }}
              ></div>
            </div>
          </div>
          <div className="flex justify-center items-center w-[15vw] h-[15vw] rounded-full bg-amber-50">
            <div ref={rightEyeRef} className="w-2/3 h-2/3 rounded-full bg-black relative">
              <div
                className="w-10 h-10 bg-amber-50 rounded-full absolute top-1/2 left-1/2"
                style={{
                  transform: `translate(-50%, -50%) translate(${rightEyePos.x}px, ${rightEyePos.y}px)`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eyes;