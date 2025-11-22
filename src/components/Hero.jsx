export default function Hero() {
  return (
    <section className="w-full bg-gray-900 text-white py-20 px-6 md:px-16 ">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">
        
        {/* LEFT TEXT */}
        <div className=" py-10 me-10" >
          <h1 className="text-5xl md:text-6xl  font-bold leading-tight">
            Upgrade Your Workout<br />
            <span className="text-blue-500">Premium Fitness Gear</span>
          </h1>

          <p className="text-gray-300 mt-4 text-lg">
            Get the best equipment for your home workouts. Dumbbells, gym mats, 
            resistance bands and more — all at affordable prices.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold">
              Shop Now
            </button>

            <button className="px-6 py-3 border border-gray-400 hover:border-white rounded-lg text-lg">
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center mt-24">
          <img 
            src="https://wallpapers.com/images/hd/fitness-enthusiastwith-multi-gym-equipment-k83vzh4xwynq7k6d.png"
            alt="Fitness Gear"
            className="rounded-2xl w-[450px] h-[550px] max-w-md object-fit-cover"
          />
        </div>

      </div>
    </section>
  );
}
