"use client";
export default function WeatherCard({ data }) {
  if (!data) {
    return null;
  } else {
    console.log(data);
  }

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return (
    <div className="flex flex-col items-center justify-center mt-10">
      <div className="bg-white/40 backdrop-blur-md p-6 rounded-2xl shadow-md text-center w-[320px] flex flex-col items-center gap-4">
        {/* City & Date */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{data.name}</h2>
          <p className="text-sm text-gray-700 mt-1">{today}</p>
        </div>

        {/* Icon + Temp */}
        <img
          src={`http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
          alt={data.weather[0].main}
          className="w-20 h-20"
        />
        <h1 className="text-5xl font-extrabold text-gray-900">
          {data.main.temp}{" "}
        </h1>
        <p className="text-lg text-gray-700">{data.weather[0].main}</p>

        {/* Extra info */}
        <div className="flex justify-between w-full text-sm mt-2 text-gray-800">
          <span>💧 {data.main.humidity}%</span>
          <span>🌬 Wind: {data.wind.speed} km/h</span>
        </div>
      </div>
    </div>
  );
}
