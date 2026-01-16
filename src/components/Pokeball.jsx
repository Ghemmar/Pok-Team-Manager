import { DotLottieReact } from "@lottiefiles/dotlottie-react";

function PokeballLoader() {
  return (
    <div className="flex justify-center items-center h-64">
      <DotLottieReact
        src="https://lottie.host/6000a147-46af-45ba-82cb-86bd66e96390/uoiCuoEasm.lottie"
        loop
        autoplay
        style={{ width: 50, height: 50 }}
      />
    </div>
  );
}

export default PokeballLoader;
