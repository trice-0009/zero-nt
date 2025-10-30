import type { TariffData } from '../types';

export const TARIFF_UPDATE_DATE = "2024-05-21T00:00:00Z";

export const TARIFFS: TariffData = {
  "currency": "GDS",
  "source": "moncash_official_updated",
  "updated_at": TARIFF_UPDATE_DATE,
  "withdraw_fees": [
    { "min": 20, "max": 99,   "fee": 7 },
    { "min": 100, "max": 249,  "fee": 14 },
    { "min": 250, "max": 499,  "fee": 19 },
    { "min": 500, "max": 999,  "fee": 30 },
    { "min": 1000, "max": 1999, "fee": 60 },
    { "min": 2000, "max": 3999, "fee": 105 },
    { "min": 4000, "max": 7999, "fee": 171 },
    { "min": 8000, "max": 11999, "fee": 247 },
    { "min": 12000, "max": 19999, "fee": 366 },
    { "min": 20000, "max": 39999, "fee": 629 },
    { "min": 40000, "max": 59999, "fee": 1011 },
    { "min": 60000, "max": 75000, "fee": 1368 }
  ]
};