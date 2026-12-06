// The launch offer, from the "Mitori offer and price proposal" doc. Buyers in the
// Americas see dollars (sales tax added at checkout); everyone else euros incl. VAT.
const americas = Intl.DateTimeFormat().resolvedOptions().timeZone?.startsWith("America/") ?? false;

export const currency = americas ? "USD" : "EUR";
const sign = americas ? "$" : "€";
export const price = {
  licence: `${sign}79`,
  founder: `${sign}49`,
  renewal: `${sign}39`,
  founderRenewal: `${sign}29`,
  review: `${sign}40`,
  pack: `${sign}10`,
};
export const taxNote = americas ? "plus sales tax where it applies" : "incl. VAT";

// TODO(Noah): confirm the address people should write to.
export const CONTACT = "hello@getmitori.com";

// The Polar checkout link for the Mitori licence, with the founder
// discount (€49, limited to the first 100 buyers) applied to it.
export const CHECKOUT_URL = "https://buy.polar.sh/polar_cl_xYgv6hiTBTC6Gu5PRENtWvonfcSuzvxOCClO22TrtD1";
export const FOUNDER_LIMIT = 100;
/** Set to false once the founder discount is used up: the page then shows the full price everywhere. */
export const FOUNDER_OPEN = true;
/** What Buy costs right now. */
export const buyPrice = FOUNDER_OPEN ? price.founder : price.licence;
