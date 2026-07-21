import { Icon } from "@/components/Icons";
import { productionBase } from "@/lib/site-links";

export function CallbackForm() {
  return (
    <div className="callback-form-shell">
      <form className="callback-form" noValidate data-callback-form>
        <div className="form-field">
          <label htmlFor="callback-name">First name</label>
          <input id="callback-name" name="firstName" type="text" autoComplete="given-name" aria-invalid="false" />
          <span className="field-error" id="callback-name-error" hidden>Enter your first name.</span>
        </div>

        <div className="form-field">
          <label htmlFor="callback-email">Email address</label>
          <input id="callback-email" name="email" type="email" inputMode="email" autoComplete="email" aria-invalid="false" />
          <span className="field-error" id="callback-email-error" hidden>Enter a valid email address.</span>
        </div>

        <div className="form-field">
          <label htmlFor="callback-phone">Phone number</label>
          <input id="callback-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid="false" />
          <span className="field-error" id="callback-phone-error" hidden>Enter a valid phone number.</span>
        </div>

        <div className="form-field">
          <label htmlFor="callback-topic">I would like to discuss</label>
          <select id="callback-topic" name="topic" aria-invalid="false">
            <option value="">Select an enquiry</option>
            <option value="demo">Demo account</option>
            <option value="live">Live account</option>
            <option value="corporate">Corporate account</option>
            <option value="fund-management">Fund management</option>
            <option value="platform-support">Platform support</option>
          </select>
          <span className="field-error" id="callback-topic-error" hidden>Choose the reason for your enquiry.</span>
        </div>

        <div className="form-consent">
          <input id="callback-consent" name="consent" type="checkbox" aria-invalid="false" aria-describedby="callback-consent-note" />
          <label htmlFor="callback-consent">I agree that Ellipsys may contact me about this enquiry. See the <a href={`${productionBase}/privacy-policy.html`}>privacy policy</a>.</label>
          <small id="callback-consent-note">Preview only: this form validates locally and does not transmit data.</small>
          <span className="field-error" id="callback-consent-error" hidden>Consent is required before a callback can be requested.</span>
        </div>

        <button type="submit" className="button button--gold">
          Check callback request <Icon name="arrow" />
        </button>
      </form>

      <div className="form-confirmation" role="status" aria-live="polite" tabIndex={-1} data-form-confirmation hidden>
        <span className="form-confirmation__icon"><Icon name="check" /></span>
        <p className="eyebrow">Prototype confirmation</p>
        <h3>Your request has been checked, not sent.</h3>
        <p>This coded preview has no form backend, so no personal information was transmitted. The production WordPress form should connect to the client-approved CRM or mail service.</p>
        <button type="button" className="text-link" data-form-reset>
          Review another request <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
