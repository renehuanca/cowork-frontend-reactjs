export const formatMoney = (value: number) =>
  `Bs ${value.toLocaleString("es-BO")}`;

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return (hours || 0) * 60 + (minutes || 0);
};

export const calculateReservationTotal = (
  price: number,
  priceUnit: string,
  startTime: string,
  endTime: string,
) => {
  if (priceUnit.toLowerCase() === "hora") {
    const duration = toMinutes(endTime) - toMinutes(startTime);
    if (duration <= 0) return price;
    return Math.ceil(duration / 60) * price;
  }
  return price;
};
