// @ts-check

export const URL = 'https://test.netlify.app/';

/**
 * Page Object for the "Request a call back" form.
 *
 * Keeps every locator and action for the page in one place so the tests read
 * as a flow ("fill the form, submit, verify") and any UI change only has to be
 * fixed here, not in every test.
 */
export class RequestCallbackPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    this.nameInput = page.getByLabel('Name');
    this.emailInput = page.getByLabel('Email');
    this.phoneInput = page.getByLabel('Phone');
    this.companyInput = page.getByLabel('Company');
    this.websiteInput = page.getByLabel('Website');
    this.employeesSelect = page.getByLabel('Number of Employees');
    this.submitButton = page.getByRole('button', { name: 'Request a call back' });
    this.thankYouMessage = page.getByText(/thank you/i);
  }

  async goto() {
    await this.page.goto(URL);
  }

  /**
   * Fill the form from a data object. Only the provided fields are filled, so
   * the same method can be reused with different data sets without forcing
   * every field to be present.
   *
   * @param {{name?: string, email?: string, phone?: string, company?: string,
   *          website?: string, employees?: string}} data
   */
  async fillForm(data = {}) {
    if (data.name !== undefined) await this.nameInput.fill(data.name);
    if (data.email !== undefined) await this.emailInput.fill(data.email);
    if (data.phone !== undefined) await this.phoneInput.fill(data.phone);
    if (data.company !== undefined) await this.companyInput.fill(data.company);
    if (data.website !== undefined) await this.websiteInput.fill(data.website);
    if (data.employees !== undefined) {
      await this.employeesSelect.selectOption({ label: data.employees });
    }
  }

  async submit() {
    await this.submitButton.click();
  }
}
