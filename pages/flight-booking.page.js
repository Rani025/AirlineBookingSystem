const { expect } = require('@playwright/test');

class FlightBookingPage {
  constructor(page) {
    this.page = page;
    this.oneWayOption = page.locator('#ctl00_mainContent_rbtnl_Trip_0');
    this.roundTripOption = page.locator('#ctl00_mainContent_rbtnl_Trip_1');
    this.departureCity = page.locator('#ctl00_mainContent_ddl_originStation1');
    this.arrivalCity = page.locator('#ctl00_mainContent_ddl_destinationStation1');
    this.departureCityInput = page.locator('#ctl00_mainContent_ddl_originStation1_CTXT');
    this.arrivalCityInput = page.locator('#ctl00_mainContent_ddl_destinationStation1_CTXT');
    this.departureCityOptions = page.locator('#glsctl00_mainContent_ddl_originStation1_CTNR');
    this.arrivalCityOptions = page.locator('#glsctl00_mainContent_ddl_destinationStation1_CTNR');
    this.departureDate = page.locator('#ctl00_mainContent_view_date1');
    this.returnDate = page.locator('#ctl00_mainContent_view_date2');
    this.calendar = page.locator('#ui-datepicker-div');
    this.searchButton = page.locator('#ctl00_mainContent_btn_FindFlights');
  }

  async open() {
    await this.page.goto('./');
  }

  async selectTripType(tripType) {
    const options = {
      oneWay: this.oneWayOption,
      roundTrip: this.roundTripOption
    };
    const option = options[tripType];
    if (!option) {
      throw new Error(`Unsupported trip type: ${tripType}`);
    }

    await option.check();
    await expect(option).toBeChecked();
  }

  async selectRoute(departure, arrival) {
    await this.departureCityInput.click();
    await this.departureCityOptions.getByRole('link', { name: departure, exact: true }).click();
    await this.arrivalCityInput.click();
    await this.arrivalCityOptions.getByRole('link', { name: arrival, exact: true }).click();
  }

  async availableArrivalCities() {
    return this.arrivalCity.locator('option').allTextContents();
  }

  async selectDate(field, availableDateIndex = 0) {
    await field.click();
    await expect(this.calendar).toBeVisible();

    const availableDates = this.calendar.locator(
      '.ui-datepicker-calendar td:not(.ui-datepicker-unselectable) a'
    );
    await expect(availableDates.nth(availableDateIndex)).toBeVisible();
    await availableDates.nth(availableDateIndex).click();

    const value = await field.inputValue();
    expect(value).toMatch(/^\d{2}\/\d{2}$/);
    return value;
  }

  async selectDepartureAndReturnDates() {
    const departure = await this.selectDate(this.departureDate, 0);
    const returning = await this.selectDate(this.returnDate, 1);
    return { departure, returning };
  }

  async search() {
    await this.searchButton.click();
  }
}

module.exports = { FlightBookingPage };
