export const formatTime = (timeStr) => {
  if (!timeStr) return '--:--';
  const parts = timeStr.split(':');
  if (parts.length >= 2) {
    let hour = parseInt(parts[0], 10);
    const minute = parts[1];
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${ampm}`;
  }
  return timeStr;
};

export const formatCoordinates = (lat, lng) => {
  if (lat == null || lng == null) return 'N/A';
  return `${Number(lat).toFixed(4)}°, ${Number(lng).toFixed(4)}°`;
};

export const formatSpeed = (speed) => {
  if (speed == null) return '0 km/h';
  return `${Number(speed).toFixed(1)} km/h`;
};
