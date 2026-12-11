/** 공장명(한글) 기준 대표 좌표 — 날씨 API용 */
export function getFactoryCoordsForWeather(factory: string): { lat: number; lng: number } {
  if (factory.includes('제2')) return { lat: 36.849008, lng: 126.876203 };
  if (factory.includes('제3')) return { lat: 35.856064, lng: 127.120223 };
  if (factory.includes('연구소')) return { lat: 37.155953, lng: 126.818511 };
  return { lat: 35.537071, lng: 129.383593 };
}

export type OpenMeteoCurrentPayload = {
  ok: true;
  factory: string;
  current: {
    temperatureC: number;
    humidityPercent: number;
    feelsLikeC: number;
    windSpeedMps: number;
    weatherCode: number;
    observedAt: string | null;
  };
};

/**
 * 정적 배포(nginx 등)에서도 동작하도록 브라우저에서 Open-Meteo를 직접 호출합니다.
 * (Next.js Route Handler는 `output: 'export'` 빌드와 함께 쓸 수 없음)
 */
export async function fetchCurrentWeatherFromOpenMeteo(
  factoryName: string
): Promise<OpenMeteoCurrentPayload | { ok: false }> {
  const coords = getFactoryCoordsForWeather(factoryName);
  const query = new URLSearchParams({
    latitude: String(coords.lat),
    longitude: String(coords.lng),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code',
    timezone: 'Asia/Seoul',
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query.toString()}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    return { ok: false };
  }

  const data = await response.json();
  const current = data?.current;

  if (!current) {
    return { ok: false };
  }

  return {
    ok: true,
    factory: factoryName,
    current: {
      temperatureC: Number(current.temperature_2m),
      humidityPercent: Number(current.relative_humidity_2m),
      feelsLikeC: Number(current.apparent_temperature),
      windSpeedMps: Number(current.wind_speed_10m),
      weatherCode: Number(current.weather_code),
      observedAt: typeof current.time === 'string' ? current.time : null,
    },
  };
}
