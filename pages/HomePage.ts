import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  // Main content locators
  readonly mainHeading: Locator;
  readonly plansSection: Locator;
  readonly locationsSection: Locator;
  readonly eventsSection: Locator;

  // Navigation links
  readonly seeAllPlansLink: Locator;
  readonly seeAllEventsLink;
  readonly contactUsLink: Locator;
  readonly joinAPlanLink: Locator;
  readonly eventsLink: Locator;
  readonly bookingsLink: Locator;

  // Booking search
  readonly bookingSearchSection: Locator;
  readonly searchButton: Locator;

  // Locations
  readonly londonOfficeLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators
    this.mainHeading = page.locator('text=Flexible workspaces designed with you in mind');
    this.plansSection = page.locator('h2').filter({ hasText: 'Our plans' });
    this.locationsSection = page.locator('h2').filter({ hasText: 'Our locations' });
    this.eventsSection = page.locator('h2').filter({ hasText: 'Upcoming events' });

    this.seeAllPlansLink = page.getByRole('link', { name: 'See all plans' }).first();
    this.seeAllEventsLink = page.getByRole('link', { name: 'See all events' }).first();
    this.contactUsLink = page.locator('a').filter({ hasText: 'Contact us' }).first();
    this.joinAPlanLink = page.locator('a').filter({ hasText: 'Join a plan' }).first();
    this.eventsLink = page.locator('a').filter({ hasText: 'Events' }).first();
    this.bookingsLink = page.locator('a').filter({ hasText: 'Bookings' }).first();

    this.bookingSearchSection = page.locator('text=Book a meeting room');
    this.searchButton = page.locator('text=Search');

    this.londonOfficeLink = page.locator('a').filter({ hasText: 'Denis Gershengoren [London Office]' }).first();
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickSeeAllPlans() {
    await this.seeAllPlansLink.click();
  }

  async clickSeeAllEvents() {
    await this.seeAllEventsLink.click();
  }

  async isMainHeadingVisible(): Promise<boolean> {
    return await this.mainHeading.isVisible();
  }

  async isPlansSectionVisible(): Promise<boolean> {
    return await this.plansSection.isVisible();
  }

  async isLocationsSectionVisible(): Promise<boolean> {
    return await this.locationsSection.isVisible();
  }

  async isEventsSectionVisible(): Promise<boolean> {
    return await this.eventsSection.isVisible();
  }

  async isBookingSearchVisible(): Promise<boolean> {
    return await this.bookingSearchSection.isVisible();
  }

  async isContactUsVisible(): Promise<boolean> {
    return await this.contactUsLink.isVisible();
  }

  async isLondonOfficeVisible(): Promise<boolean> {
    return await this.londonOfficeLink.isVisible();
  }
}