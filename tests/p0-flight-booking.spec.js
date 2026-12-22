const { test, expect } = require('@playwright/test');
const { FlightBookingPage } = require('../pages/flight-booking.page');

test.describe('P0 flight booking regression', () => {
  let booking;

  test.beforeEach(async ({ page }) => {
    booking = new FlightBookingPage(page);
    await booking.open();
  });

  test('blocks search when required departure and arrival cities are missing', async ({ page }) => {
    await booking.search();

    await expect(page.getByText('Select Departure City', { exact: true })).toBeVisible();
    await expect(page.getByText('Select Arrival City', { exact: true })).toBeVisible();
    await expect(page).not.toHaveURL(/#search\.aspx\?mode=search/);
  });

  test('updates destination options based on the selected departure city', async () => {
    await booking.selectRoute('Delhi (DEL)', 'Mumbai (BOM)');

    const arrivalCities = await booking.availableArrivalCities();
    expect(arrivalCities).toContain('Mumbai (BOM)');
    expect(arrivalCities).not.toContain('Delhi (DEL)');
  });

  test('switches between one-way and round-trip modes', async () => {
    await booking.selectTripType('roundTrip');
    await booking.selectTripType('oneWay');
    await booking.selectTripType('roundTrip');
  });

  test('submits a valid one-way booking with a departure date', async ({ page }) => {
    await booking.selectTripType('oneWay');
    await booking.selectRoute('Delhi (DEL)', 'Mumbai (BOM)');
    await booking.selectDate(booking.departureDate);
    await booking.search();

    await expect(page).toHaveURL(/#search\.aspx\?mode=search/);
  });

  test('submits a valid round-trip booking with departure and return dates', async ({ page }) => {
    await booking.selectTripType('roundTrip');
    await booking.selectRoute('Delhi (DEL)', 'Mumbai (BOM)');

    const { departure, returning } = await booking.selectDepartureAndReturnDates();
    expect(Date.parse(`2000-${returning.slice(3)}-${returning.slice(0, 2)}`))
      .toBeGreaterThan(Date.parse(`2000-${departure.slice(3)}-${departure.slice(0, 2)}`));

    await booking.search();
    await expect(page).toHaveURL(/#search\.aspx\?mode=search/);
  });
});
