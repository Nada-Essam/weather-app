export default function Forecast({ data }) {
  if (!data) {
    return null;
  } else {
    console.log(data);
  }
  const forecastDays = [0, 8, 16, 24, 32].map((index) => data.list[index]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
      {forecastDays.map((day, index) => (
        <div
          key={index}
          className="bg-white/40 backdrop-blur-md p-6 rounded-2xl shadow-md text-center w-[250px] flex flex-col items-center justify-center gap-3 hover:scale-105 transition-transform"
        >
          <h2 className="text-2xl font-bold text-gray-900">{}</h2>
          <h2 className="text-xl font-semibold">{day.dt_txt.split(" ")[0]}</h2>
          <img
            src={`http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
            alt={day.weather[0].main}
            className="w-20 h-20"
          />
          <h1 className="text-4xl font-bold">{day.main.temp.toFixed(0)}°</h1>
          <p className="text-lg text-gray-700">{day.weather[0].main}</p>
        </div>
      ))}
    </div>
  );
}
