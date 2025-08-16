import React from 'react'

const Text = () => {
  return (
    <div id="hud-videos" class="absolute z-[1] inset-0 bottom-(--hero-left-height) sm:bottom-0 top-(--hero-right-height) sm:top-0 lg:top-(--navbar-height) opacity-0 mounted:opacity-100 transition-opacity duration-1000 delay-2000 ease-out-cubic mix-blend-multiply"> <video src="https://avax-assets.pages.dev/hud.mp4" playsinline="" loop="" muted="" class="absolute z-[1] right-(--padding-base) sm:right-(--padding-md) top-(--padding-md) w-[40%] sm:w-1/3 h-auto object-contain"></video> <video src="https://avax-assets.pages.dev/hud.mp4" playsinline="" loop="" muted="" class="absolute z-[1] left-(--padding-base) bottom-(--padding-md) w-1/3 sm:w-1/4 h-auto object-contain -scale-100"></video> </div>
  )
}

export default Text